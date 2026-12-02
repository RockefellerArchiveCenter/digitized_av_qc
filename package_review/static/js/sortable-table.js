/*
 *   This content is licensed according to the W3C Software License at
 *   https://www.w3.org/Consortium/Legal/2015/copyright-software-and-document
 *
 *   Adapted from the ARIA Authoring Practices Guide sortable table example:
 *   https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/
 *
 *   Desc:   Adds sorting to a HTML data table that implements ARIA Authoring Practices
 */

class SortableTable {
  constructor(tableNode) {
    this.tableNode = tableNode;
    this.columnHeaders = tableNode.querySelectorAll('thead th');

    for (var i = 0; i < this.columnHeaders.length; i++) {
      var buttonNode = this.columnHeaders[i].querySelector('button');
      if (buttonNode) {
        buttonNode.setAttribute('data-column-index', i);
        buttonNode.addEventListener('click', this.handleClick.bind(this));
      }
    }
  }

  setColumnHeaderSort(columnIndex) {
    columnIndex = parseInt(columnIndex);

    for (var i = 0; i < this.columnHeaders.length; i++) {
      var ch = this.columnHeaders[i];
      if (i === columnIndex) {
        var sortValue = ch.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
        ch.setAttribute('aria-sort', sortValue);
        this.sortColumn(columnIndex, sortValue, ch.classList.contains('num'));
      } else if (ch.querySelector('button')) {
        ch.removeAttribute('aria-sort');
      }
    }
  }

  sortColumn(columnIndex, sortValue, isNumber) {
    function compareValues(a, b) {
      if (a.value === b.value) {
        return 0;
      }
      var result = isNumber ? a.value - b.value : a.value < b.value ? -1 : 1;
      return sortValue === 'ascending' ? result : -result;
    }

    var tbodyNode = this.tableNode.querySelector('tbody');
    var rowNodes = Array.from(tbodyNode.rows);
    var dataCells = rowNodes.map(function (rowNode, index) {
      var dataCell = rowNode.cells[columnIndex];
      var value = dataCell.dataset.sortValue ?? dataCell.textContent;
      value = value.toLowerCase().trim();
      return { index: index, value: isNumber ? parseFloat(value) : value };
    });

    dataCells.sort(compareValues);

    for (var i = 0; i < dataCells.length; i += 1) {
      tbodyNode.appendChild(rowNodes[dataCells[i].index]);
    }
  }

  handleClick(event) {
    this.setColumnHeaderSort(event.currentTarget.getAttribute('data-column-index'));
  }
}

window.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('table.sortable').forEach(function (table) {
    new SortableTable(table);
  });
});
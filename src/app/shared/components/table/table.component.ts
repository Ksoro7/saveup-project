import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

type TableColumn = {
  libelle: string;
  key: string;
  type?: string;
  isHref?: boolean;
  depth?: number;
  displayFormat?: string;
  pipe?: string;
  align?: string;
  arrayElementKey?: string;
  filterValue?: string;
  customClass?: string;
  data?:any;
};

/** table definition interface */
export interface TableDefinition {
  title?: string;
  actionZone: boolean;
  actionZoneLibelle: string;
  actionZoneIcon: string;
  actionZoneFloat: boolean;
  callToActionText: string;
  // showEditBtn?: boolean;
  // showDetailsBtn?: boolean;
  // showDeleteBtn?: boolean;
  // upperAddButton?: boolean;
  upperExportButton?: boolean;
  // upperRefreshButton: boolean;
  // upperSearchZone: boolean;
  showFilterRow?: boolean;
  refreshButton: boolean;
  selectedItem: boolean;
  hideId?: boolean;
  tableSize: string;
  itemsPerPage: number;
  activePagination: boolean;
  startIndex: number;
  lastIndex: number;
  count: number;
  takeAll: boolean;
  loading: boolean;
  data: [];
  columnsDef: TableColumn[];
  itemPerPageParam: { libelle: string; value: string | number }[];
  loadItem: Function;
  onShowDetails: Function;
  onAddItem?: Function;
  onDeleteItem?: Function;
  onEditItem?: Function;
  onExportData?: Function;
  item?:any;
  addItem?:boolean,
  delete?: boolean,
    search?: boolean,
    unlock?: boolean,
    modify?: boolean,
    showDetails?: boolean,
    detailsWorkcase?: boolean,
    checkedItem?: boolean,
    selectItem?: boolean,
    info?: null,
    error?: null,
    dataSource?: [],
    searchItem?:any;
      
    }


@Component({
  selector: 'table-component',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss'],
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class TableComponent implements OnInit, OnChanges {
  @Input() tableDefinition!: TableDefinition;
  @Input() dataSource: any;
  @Output() itemSelected = new EventEmitter<Object>();

  rawData: any;
  itemToDisplay: any[] = [];
  page: number = 1;

  constructor() {}

  ngOnInit(): void {
    this.rawData = [...this.dataSource];
  }

  ngOnChanges(changes: SimpleChanges) {
    this.rawData = [...this.dataSource];
    if (this.tableDefinition.activePagination) {
      this.itemToDisplay = this.rawData;

    } else {
      const begin =
        this.tableDefinition.startIndex * this.tableDefinition.itemsPerPage;
      const end = begin + this.tableDefinition.itemsPerPage;
      this.itemToDisplay = this.rawData.slice(begin, end);
    }
    // console.log('itemtodisplay',this.itemToDisplay)
    // console.log('rawdata',this.rawData)
    // console.log('datasource',this.dataSource)
  }

  /** handle page change */
  changePage(event: number) {
    this.page = event;
    if (this.tableDefinition.activePagination) {
      this.tableDefinition.startIndex = event - 1; // * this.tableDefinition.itemsPerPage;
      this.tableDefinition.loadItem();
    } else {
      this.tableDefinition.startIndex =
        (event - 1) * this.tableDefinition.itemsPerPage;
      const begin: number = this.tableDefinition.startIndex;
      const end: number = begin + this.tableDefinition.itemsPerPage;
      this.itemToDisplay = this.rawData.slice(begin, end);
    }
  }

  /** handle refresh table */
  refresh() {
    this.rawData = [];
    if (this.tableDefinition.activePagination) {
      this.changePage(1);
    } else {
      this.clearAllFilter();
      this.tableDefinition.loadItem();
      this.changePage(1);
    }
  }

  /** affiche valeur d'un objet */
  showObjectProperties = (
    column: TableColumn,
    record: { [x: string]: { [x: string]: any } }
  ): string => {
    if (column.depth) {
      let temp = column.key.split('.');
      let prefixKey = temp[0];
      let surfixKey = temp[column.depth];

      if (
        column.type == 'objectdatepicker' &&
        record[prefixKey][surfixKey] &&
        record[prefixKey][surfixKey].contains('-')
      ) {
        record[prefixKey][surfixKey] = record[prefixKey][surfixKey].replaceAll(
          '-',
          '/'
        );
      }
      return record[prefixKey] && record[prefixKey][surfixKey]
        ? record[prefixKey][surfixKey]
        : '';
    } else {
      return '';
    }
  };

  /** affiche valeur d'un array */
  showArrayProperties = (
    column: TableColumn,
    record: { [x: string]: any }
  ): string => {
    if (column.arrayElementKey) {
      let array = record[column.key];
      let arrayElementKey = column.arrayElementKey;
      let str = '';
      let i = 0;
      array.forEach((element: any) => {
        str =
          i == 0
            ? element[arrayElementKey]
            : str + ', ' + element[arrayElementKey];
        i++;
      });
      return str;
    } else {
      return '';
    }
  };

  /** Handle item selection */
  onSelectedItem(item: Object | undefined) {
    this.itemSelected.emit(item);
  }

  /** Filter data */
  filterData(column: TableColumn, index: number): void {
    console.log('filterData', column, index);
    if (column.filterValue) {
      const term = column.filterValue.toLowerCase();
      //
      this.rawData = this.dataSource.filter((data : any) => {
        if (column.type === 'object') {
          const keys = column.key.split('.');
          return keys.length === 2 && data[keys[0]][keys[1]]
            ? data[keys[0]][keys[1]].toLowerCase().includes(term)
            : false;
        } else {
          return data[column.key]
            ? data[column.key].toLowerCase().includes(term)
            : false;
        }
      });
      //
      this.tableDefinition.count = this.rawData.length;
      this.changePage(1);
    } else {
      this.clearFilter(index);
    }
  }

  /** clear filter */
  clearFilter(index: number): void {
    this.tableDefinition.columnsDef[index].filterValue = '';
    this.rawData = [...this.dataSource];
    this.tableDefinition.count = this.rawData.length;
    this.changePage(1);
  }

  /** clear all filter */
  clearAllFilter(): void {
    this.tableDefinition.columnsDef.forEach((column: TableColumn) => {
      column.filterValue = '';
    });
  }

  /** export */
  export() {
    if (this.tableDefinition.onExportData) {
      this.tableDefinition.onExportData();
    }
  }
  /** search */
  // search(text: string, pipe: PipeTransform): any {
  //   return this.rawData.filter(data => {
  //     const term = text.toLowerCase();
  //     return data.name.toLowerCase().includes(term) || pipe.transform(country.area).includes(term) || pipe.transform(country.population).includes(term);
  //   });
  // }

  onEtapeChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    if (selectedValue === 'Technicien Intervention') {
      this.rawData.filter((task:any) => task.etape === selectedValue);
      this.changePage(this.page)
    } 
    else{
      this.itemToDisplay= [];
    }
  }
}

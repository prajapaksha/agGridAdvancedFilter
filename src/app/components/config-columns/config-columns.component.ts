import { Component, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { AgGridAngular } from "ag-grid-angular";
import {
  ClientSideRowModelModule,
  ColDef,
  ColGroupDef,
  GridApi,
  GridReadyEvent,
  HeaderValueGetterParams,
  ModuleRegistry,
  NumberFilterModule,
  TextFilterModule,
  ValidationModule,
  ValueGetterParams,
} from "ag-grid-community";
import {
  AdvancedFilterModule,
  ColumnMenuModule,
  ContextMenuModule,
  RowGroupingModule,
} from "ag-grid-enterprise";
import { IOlympicData } from "../../models";

const isProduction = false; // Set to true for production
ModuleRegistry.registerModules([
  TextFilterModule,
  NumberFilterModule,
  AdvancedFilterModule,
  ClientSideRowModelModule,
  ColumnMenuModule,
  ContextMenuModule,
  RowGroupingModule,
  ...(!isProduction ? [ValidationModule] : []),
]);

function valueGetter(params: ValueGetterParams<IOlympicData, number>) {
  return params.data && params.colDef.field ? params.data[params.colDef.field] * -1 : null;
}

let includeHiddenColumns = false;

@Component({
  selector: 'app-config-columns',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './config-columns.component.html',
  styleUrls: ['./config-columns.component.scss']
})
export class ConfigColumnsComponent {
  private gridApi!: GridApi<IOlympicData>;

  columnDefs: (ColDef | ColGroupDef)[] = [
    {
      field: "athlete",
      filterParams: {
        caseSensitive: true,
        filterOptions: ["contains"],
      },
    },
    { field: "country", rowGroup: true, hide: true },
    { field: "sport", hide: true },
    { field: "age", minWidth: 100, filter: false },
    {
      headerName: "Medals (+)",
      children: [
        { field: "gold", minWidth: 100 },
        { field: "silver", minWidth: 100 },
        { field: "bronze", minWidth: 100 },
      ],
    },
    {
      headerName: "Medals (-)",
      children: [
        {
          field: "gold",
          headerValueGetter: (
            params: HeaderValueGetterParams<IOlympicData, number>,
          ) => (params.location === "advancedFilter" ? "Gold (-)" : "Gold"),
          valueGetter: valueGetter,
          cellDataType: "number",
          minWidth: 100,
        },
        {
          field: "silver",
          headerValueGetter: (
            params: HeaderValueGetterParams<IOlympicData, number>,
          ) => (params.location === "advancedFilter" ? "Silver (-)" : "Silver"),
          valueGetter: valueGetter,
          cellDataType: "number",
          minWidth: 100,
        },
        {
          field: "bronze",
          headerValueGetter: (
            params: HeaderValueGetterParams<IOlympicData, number>,
          ) => (params.location === "advancedFilter" ? "Bronze (-)" : "Bronze"),
          valueGetter: valueGetter,
          cellDataType: "number",
          minWidth: 100,
        },
      ],
    },
  ];
  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 180,
    filter: true,
  };
  groupDefaultExpanded = 1;
  rowData!: IOlympicData[];

  private http = inject(HttpClient);

  onIncludeHiddenColumnsToggled() {
    includeHiddenColumns = !includeHiddenColumns;
    this.gridApi.setGridOption(
      "includeHiddenColumnsInAdvancedFilter",
      includeHiddenColumns,
    );
    const button = document.querySelector("#includeHiddenColumns") as HTMLButtonElement;
    if (button) {
      button.textContent = `${includeHiddenColumns ? "Exclude" : "Include"} Hidden Columns`;
    }
  }

  onGridReady(params: GridReadyEvent<IOlympicData>) {
    this.gridApi = params.api;

    this.http
      .get<IOlympicData[]>("https://www.ag-grid.com/example-assets/olympic-winners.json")
      .subscribe((data) => (this.rowData = data));
  }
}

import { Component, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { AgGridAngular } from "ag-grid-angular";
import {
  AdvancedFilterBuilderVisibleChangedEvent,
  AdvancedFilterModel,
  ClientSideRowModelModule,
  ColDef,
  GridApi,
  GridReadyEvent,
  GridState,
  GridStateModule,
  IAdvancedFilterBuilderParams,
  ModuleRegistry,
  NumberFilterModule,
  TextFilterModule,
  ValidationModule,
} from "ag-grid-community";
import {
  AdvancedFilterModule,
  ColumnMenuModule,
  ContextMenuModule,
} from "ag-grid-enterprise";
import { IOlympicData } from "../../models";

const isProduction = false; // Set to true for production
ModuleRegistry.registerModules([
  TextFilterModule,
  NumberFilterModule,
  GridStateModule,
  AdvancedFilterModule,
  ClientSideRowModelModule,
  ColumnMenuModule,
  ContextMenuModule,
  ...(!isProduction ? [ValidationModule] : []),
]);

const initialAdvancedFilterModel: AdvancedFilterModel = {
  filterType: "join",
  type: "AND",
  conditions: [
    {
      filterType: "join",
      type: "OR",
      conditions: [
        {
          filterType: "number",
          colId: "age",
          type: "greaterThan",
          filter: 23,
        },
        {
          filterType: "text",
          colId: "sport",
          type: "endsWith",
          filter: "ing",
        },
      ],
    },
    {
      filterType: "text",
      colId: "country",
      type: "contains",
      filter: "united",
    },
  ],
};

@Component({
  selector: 'app-config-filter-builder',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './config-filter-builder.component.html',
  styleUrls: ['./config-filter-builder.component.scss']
})
export class ConfigFilterBuilderComponent {
  private gridApi!: GridApi<IOlympicData>;

  advancedFilterBuilderParams: IAdvancedFilterBuilderParams = {
    showMoveButtons: true,
    suppressFullScreenButton: true,
    buttons: ["clear", "apply", "cancel"],
  };
  columnDefs: ColDef[] = [
    { field: "athlete" },
    { field: "country" },
    { field: "sport" },
    { field: "age", minWidth: 100 },
    { field: "gold", minWidth: 100 },
    { field: "silver", minWidth: 100 },
    { field: "bronze", minWidth: 100 },
  ];
  defaultColDef: ColDef = {
    flex: 1,
    minWidth: 180,
    filter: true,
  };
  get popupParent(): HTMLElement | null {
    return document.getElementById("wrapper");
  }
  initialState: GridState = {
    filter: {
      advancedFilterModel: initialAdvancedFilterModel,
    },
  };
  rowData!: IOlympicData[];

  private http = inject(HttpClient);

  onAdvancedFilterBuilderVisibleChanged(
    event: AdvancedFilterBuilderVisibleChangedEvent<IOlympicData>,
  ) {
    const eButton = document.getElementById("advancedFilterBuilderButton");
    if (eButton) {
      if (event.visible) {
        eButton.setAttribute("disabled", "");
      } else {
        eButton.removeAttribute("disabled");
      }
    }
  }

  onFilterChanged() {
    const advancedFilterApplied = !!this.gridApi.getAdvancedFilterModel();
    const filterIcon = document.getElementById("advancedFilterIcon");
    if (filterIcon) {
      filterIcon.classList.toggle("filter-icon-disabled", !advancedFilterApplied);
    }
  }

  showBuilder() {
    this.gridApi.showAdvancedFilterBuilder();
  }

  onGridReady(params: GridReadyEvent<IOlympicData>) {
    this.gridApi = params.api;

    // Could also be provided via grid option `advancedFilterParent`.
    // Setting the parent removes the Advanced Filter input from the grid,
    // allowing the Advanced Filter to be edited only via the Builder, launched via the API.
    params.api.setGridOption(
      "advancedFilterParent",
      document.getElementById("advancedFilterParent"),
    );

    this.http
      .get<IOlympicData[]>("https://www.ag-grid.com/example-assets/olympic-winners.json")
      .subscribe((data) => (this.rowData = data));
  }
}

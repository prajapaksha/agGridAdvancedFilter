

import { Component } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { AdvancedFilterModule } from 'ag-grid-enterprise';
// Register AG Grid Community Modules
ModuleRegistry.registerModules([AllCommunityModule, AdvancedFilterModule]);

@Component({
  selector: 'app-ag-grid-advanced-filter-demo',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: 'ag-grid-advanced-filter-demo.html',
  styleUrl: 'ag-grid-advanced-filter-demo.scss',
})
export class AgGridAdvancedFilterDemo {
  public enableAdvancedFilter = true;
  public columnDefs: ColDef[] = [
    { field: 'make', filter: 'agTextColumnFilter' },
    { field: 'model', filter: 'agTextColumnFilter' },
    { field: 'price', filter: 'agNumberColumnFilter' },
  ];

  public rowData = [
    { make: 'Toyota', model: 'Celica', price: 35000 },
    { make: 'Ford', model: 'Mondeo', price: 32000 },
    { make: 'Porsche', model: 'Boxster', price: 72000 },
  ];

  public defaultColDef: ColDef = {
    flex: 1,
    minWidth: 150,
    filter: true,
    floatingFilter: true,
    resizable: true,
  };
}

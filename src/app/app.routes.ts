import { Route } from '@angular/router';
export const appRoutes: Route[] = [
	{
		path: 'filter-demo',
		loadComponent: () =>
			import('./components/filter-demo/ag-grid-advanced-filter-demo').then(m => m.AgGridAdvancedFilterDemo),
	},
	{
		path: 'enable-filter',
		loadComponent: () =>
			import('./components/enable-filter/enable-filter.component').then(m => m.EnableFilterComponent),
	},
	{
		path: 'filter-builder',
		loadComponent: () =>
			import('./components/filter-builder/filter-builder.component').then(m => m.FilterBuilderComponent),
	},
	{
		path: 'config-columns',
		loadComponent: () =>
			import('./components/config-columns/config-columns.component').then(m => m.ConfigColumnsComponent),
	},
	{
		path: 'filter-model',
		loadComponent: () =>
			import('./components/filter-model/filter-model.component').then(m => m.FilterModelComponent),
	},
	{
		path: 'config-filter',
		loadComponent: () =>
			import('./components/config-filter/config-filter.component').then(m => m.ConfigFilterComponent),
	},
	{
		path: 'filter-parent',
		loadComponent: () =>
			import('./components/filter-parent/filter-parent.component').then(m => m.FilterParentComponent),
	},
	{
		path: 'config-filter-builder',
		loadComponent: () =>
			import('./components/config-filter-builder/config-filter-builder.component').then(m => m.ConfigFilterBuilderComponent),
	},
	{
		path: 'grid-state',
		loadComponent: () =>
			import('./components/grid-state/grid-state.component').then(m => m.GridStateComponent),
	},
	{
		path: 'set-state',
		loadComponent: () =>
			import('./components/set-state/set-state.component').then(m => m.SetStateComponent),
	},
];

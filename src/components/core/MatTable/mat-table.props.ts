import { Translate } from 'next-translate';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import MatTableEditField from './MatTableEditField';

export interface MatTableProps {
  title?: any;
  data: any;
  columns: any;
  actions?: any;
  options?: any;
  isLoading?: boolean;
  totalCount?: number;
  page?: number;
  editable?: any;
  tableRef?: any;
  detailPanel?: any;
  renderSummaryRow?: any;
  onPageChange?: (page: number, pageSize: number) => void;
  onRowsPerPageChange?: (pageSize: number) => void;
  onOrderChange?: (orderBy: number, orderDirection: 'desc' | 'asc') => void;
  onRowClick?: (event?: any, rowData?: any) => void;
  onSelectionChange?: (rows: any) => void;
  customComponents?: any;
  parentChildData?: (row: any, rows: any) => any;
}

export const defaultOptions: any = {
  filtering: false,
  maxColumnSort: 0,
  draggable: false,
  paging: false,
  pageSizeOptions: [5, 10],
  emptyRowsWhenPaging: false,
  actionsColumnIndex: -1,
  actionsCellStyle: { paddingLeft: 21.5 },
  search: true,
  headerStyle: {
    fontSize: '13px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: 'rgba(0, 0, 0, 0.8)',
    position: 'sticky',
    padding: '8px 16px',
    zIndex: 1
  },
  cellStyle: {
    fontSize: '13px'
  },
  searchFieldStyle: {
    border: '0px'
  }
};

export const localization: any = (t: Translate) => {
  return {
    body: {
      emptyDataSourceMessage: t('message-no-records-to-display'),
      addTooltip: t('tooltip-add'),
      editTooltip: t('tooltip-edit'),
      deleteTooltip: t('tooltip-delete'),
      editRow: {
        saveTooltip: t('tooltip-save'),
        cancelTooltip: t('tooltip-cancel'),
        deleteText: t('tooltip-delete-text')
      }
    },
    toolbar: {
      searchPlaceholder: t('placeholder-search'),
      searchTooltip: t('tooltip-search')
    },
    pagination: {
      labelRowsPerPage: t('label-rows-per-page'),
      previousTooltip: t('tooltip-previous-page'),
      firstTooltip: t('tooltip-first-page'),
      nextTooltip: t('tooltip-next-page'),
      lastTooltip: t('tooltip-last-page')
    },
    header: {
      actions: t('label-actions')
    }
  };
};

const Container = styled(Paper)({
  boxShadow: 'none'
});

export const defaultComponents = {
  Container: Container,
  EditField: MatTableEditField
};

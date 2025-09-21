import React from 'react';
import useTranslation from 'next-translate/useTranslation';
import MaterialTable from '@material-table/core';
import {
  defaultOptions,
  localization,
  MatTableProps,
  defaultComponents
} from './mat-table.props';

export default function MatCustomTable(props: MatTableProps) {
  const { t } = useTranslation('common');
  const { customComponents } = props;

  return (
    <MaterialTable
      options={{ ...defaultOptions }}
      components={{
        ...defaultComponents,
        ...customComponents
      }}
      localization={localization(t)}
      {...props}
    />
  );
}

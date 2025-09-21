import React from "react";
import MatCustomTable, {defaultOptions} from "@core/MatTable";
import useTranslation from "next-translate/useTranslation";

const initialData = [
    {
        id: 1,
        firstName: "Mara",
        lastName: "Manager",
        email: "mara.manager@demo.local",
        jobTitle: "Engineering Manager",
        department: "Engineering",
        salary: 15000,
        active: true
    },
    {
        id: 2,
        firstName: "Emil",
        lastName: "Employee",
        email: "emil.employee@demo.local",
        jobTitle: "Backend Developer",
        department: "Engineering",
        salary: 9000,
        active: true
    },
    {
        id: 3,
        firstName: "Corina",
        lastName: "Coworker",
        email: "corina.coworker@demo.local",
        jobTitle: "QA Engineer",
        department: "Engineering",
        salary: 8000,
        active: true
    },
    {
        id: 4,
        firstName: "Oana",
        lastName: "Ops",
        email: "oana.ops@demo.local",
        jobTitle: "HR Specialist",
        department: "HR",
        salary: 7000,
        active: false
    },
];

const columns = [
    {title: "ID", field: "id", editable: "never", defaultSort: "asc", width: 80},
    {title: "First Name", field: "firstName", validate: row => !!row.firstName || "First name required"},
    {title: "Last Name", field: "lastName", validate: row => !!row.lastName || "Last name required"},
    {title: "Email", field: "email", type: "string", validate: row => /.+@.+\..+/.test(row.email) || "Invalid email"},
    {title: "Job Title", field: "jobTitle"},
    {title: "Department", field: "department", lookup: {Engineering: "Engineering", HR: "HR"} as any},
    {
        title: "Salary",
        field: "salary",
        type: "currency",
        currencySetting: {currencyCode: "EUR"},
        validate: r => (r.salary ?? 0) >= 0 || ">= 0"
    },
    {title: "Active", field: "active", type: "boolean", align: "center"},
];


export default function EmployeesTable() {
    const {t} = useTranslation();
    const [data, setData] = React.useState(initialData);

    const options = {
        ...defaultOptions,
        rowStyle: {overflowWrap: 'break-word'}
    };

    const actions =
        [
            {
                icon: "refresh",
                tooltip: "Reset to demo data",
                isFreeAction: true,
                onClick: () => setData(initialData),
            },
        ]

    const editableActions = {
        onRowAdd: (newData) =>
            new Promise<void>((resolve) => {
                setTimeout(() => {
                    setData(prev => [{...newData, id: 1}, ...prev]);
                    resolve();
                }, 300);
            }),
        onRowUpdate: (newData, oldData) =>
            new Promise<void>((resolve) => {
                setTimeout(() => {
                    if (oldData) {
                        setData(prev => {
                            const copy = [...prev];
                            const idx = copy.findIndex(x => x.id === oldData.id);
                            copy[idx] = {...(newData), id: oldData.id};
                            return copy;
                        });
                    }
                    resolve();
                }, 300);
            }),
        onRowDelete: (oldData) =>
            new Promise<void>((resolve) => {
                setTimeout(() => {
                    setData(prev => prev.filter(x => x.id !== oldData.id));
                    resolve();
                }, 300);
            }),
    }

    return (
        <MatCustomTable
            title={t('title-employees-table')}
            columns={columns}
            data={data}
            options={options}
            actions={actions}
            editable={editableActions}
        />
    );
}

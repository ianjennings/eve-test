import {
  initializeBlock,
  useBase,
  useRecords,
  useGlobalConfig,
  TablePickerSynced,
  ViewPickerSynced,
  FieldPickerSynced,
  Box,
  FormField,
} from "@airtable/blocks/ui";
import React from "react";

// This app uses chart.js and the react-chartjs-2 packages.
// Install them by running this in the terminal:
// npm install chart.js react-chartjs-2
import { Bar } from "react-chartjs-2";

const GlobalConfigKeys = {
  TABLE_ID: "tableId",
  VIEW_ID: "viewId",
  X_FIELD_ID: "xFieldId",
  GROUP_FILED_ID: "groupFieldId",
};

const airtableColors = [
  "#2d7ff9",
  "#18bfff",
  "#ff08c2",
  "#f82b60",
  "#ff6f2c",
  "#fcb400",
  "#20c933",
  "#8b46ff",
  "#666666",
];

function SimpleChartApp() {
  const base = useBase();
  const globalConfig = useGlobalConfig();

  const tableId = globalConfig.get(GlobalConfigKeys.TABLE_ID);
  const table = base.getTableByIdIfExists(tableId);

  const viewId = globalConfig.get(GlobalConfigKeys.VIEW_ID);
  const view = table ? table.getViewByIdIfExists(viewId) : null;

  const xFieldId = globalConfig.get(GlobalConfigKeys.X_FIELD_ID);
  const xField = table ? table.getFieldByIdIfExists(xFieldId) : null;

  const groupFieldId = globalConfig.get(GlobalConfigKeys.GROUP_FILED_ID);
  const groupField = table ? table.getFieldByIdIfExists(groupFieldId) : null;

  const records = useRecords(view);

  const data =
    records && xField ? getChartData({ records, xField, groupField }) : null;

  return (
    <Box
      position="absolute"
      top={0}
      left={0}
      right={0}
      bottom={0}
      display="flex"
      flexDirection="column"
    >
      <Settings table={table} />
      {data && (
        <Box position="relative" flex="auto" padding={3}>
          <Bar
            data={data}
            options={{
              type: "bar",
              maintainAspectRatio: false,
              scales: {
                xAxes: [
                  {
                    stacked: true,
                  },
                ],
                yAxes: [
                  {
                    stacked: true,
                  },
                ],
              },
              legend: {
                display: false,
              },
            }}
          />
        </Box>
      )}
    </Box>
  );
}

function getGroupFields(records, groupField) {
  const groupFields = [];

  for (const record of records) {
    let g = record.getCellValueAsString(groupField);

    if (!groupFields.includes(g)) {
      groupFields.push(g);
    }
  }

  let returns = [];
  groupFields.forEach((label, i) => {
    console.log("group label", label);

    returns.push({
      label,
      backgroundColor: null,
      data: [],
    });
  });

  return returns;
}

function getChartData({ records, xField, groupField }) {
  // map that groups records by x value
  const recordsByXValueString = new Map();

  for (const record of records) {
    // get the x value for each record
    const xValue = record.getCellValue(xField);

    // determine the x value string
    const xValueString =
      xValue === null ? null : record.getCellValueAsString(xField);

    if (!recordsByXValueString.has(xValueString)) {
      // create an array of a single value if the entry does not exist
      recordsByXValueString.set(xValueString, [record]);
    } else {
      // otherwise append to array
      recordsByXValueString.get(xValueString).push(record);
    }
  }

  const labels = [];

  // for each record grouped by x value
  for (const [xValueString, records] of recordsByXValueString.entries()) {
    // get the x value string (if exists)
    const label = xValueString === null ? "Empty" : xValueString;

    labels.push(label);
  }

  const groupFields = getGroupFields(records, groupField);

  const dataSet = {
    labels,
    datasets: [],
  };

  groupFields.forEach((group, i) => {
    group.backgroundColor = airtableColors[i % airtableColors.length];

    labels.forEach((label, i) => {
      let records = recordsByXValueString.get(label);
      records.forEach((record) => {
        group.data[i] = group.data[i] || 0;

        if (group.label == record.getCellValueAsString(groupField)) {
          // create an array of a single value if the entry does not exist
          group.data[i]++;
        }
      });
    });
  });

  console.log(groupFields);
  console.log(dataSet);

  dataSet.datasets = groupFields;

  return dataSet;
}

function Settings({ table }) {
  return (
    <Box display="flex" padding={3} borderBottom="thick">
      <FormField label="Table" width="25%" paddingRight={1} marginBottom={0}>
        <TablePickerSynced globalConfigKey={GlobalConfigKeys.TABLE_ID} />
      </FormField>
      {table && (
        <FormField label="View" width="25%" paddingX={1} marginBottom={0}>
          <ViewPickerSynced
            table={table}
            globalConfigKey={GlobalConfigKeys.VIEW_ID}
          />
        </FormField>
      )}
      {table && (
        <FormField
          label="X-axis field"
          width="25%"
          paddingLeft={1}
          marginBottom={0}
        >
          <FieldPickerSynced
            table={table}
            globalConfigKey={GlobalConfigKeys.X_FIELD_ID}
          />
        </FormField>
      )}
      {table && (
        <FormField
          label="Group field"
          width="25%"
          paddingLeft={1}
          marginBottom={0}
        >
          <FieldPickerSynced
            table={table}
            globalConfigKey={GlobalConfigKeys.GROUP_FILED_ID}
          />
        </FormField>
      )}
    </Box>
  );
}

initializeBlock(() => <SimpleChartApp />);

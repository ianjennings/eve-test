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

const AIRTABLE_COLORS = [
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
    records && xField && groupField
      ? getChartData({ records, xField, groupField })
      : null;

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

// create a unique array of all possible groups
function getGroups(records, groupField) {
  // empty array holds all found values
  const groupFields = [];

  // loop through every record and find the value of the groupField
  for (const record of records) {
    // get the value as a string
    let groupString = record.getCellValueAsString(groupField);

    // if the value does not exist in our found values, add it
    if (!groupFields.includes(groupString)) {
      groupFields.push(groupString);
    }
  }

  return groupFields;
}

// turns an index into a color.
function getColorByIndex(index) {
  // if index is higher than array of colors, start over using modulation
  return AIRTABLE_COLORS[index % AIRTABLE_COLORS.length];
}

// create a map of {xvalue => [records, ...]}
function mapXValues(records, xField) {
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

  return recordsByXValueString;
}

// loop through the keys of the x value map and return them
function generateLabels(recordsByXValueString) {
  const labels = [];

  // for each record grouped by x value
  for (const [xValueString, records] of recordsByXValueString.entries()) {
    // get the x value string (if exists)
    const label = xValueString === null ? "Empty" : xValueString;

    labels.push(label);
  }

  return labels;
}

function calculateChartData(recordsByXValueString, groupField, labels, groups) {
  // this is a special data structure determined by chart.js
  // https://www.chartjs.org/docs/2.8.0/charts/bar.html?h=stacked
  const data = {
    labels,
    datasets: [],
  };

  groups.forEach((group, i) => {
    // for every found group, create the chart.js data struture
    const dataset = {
      label: group,
      backgroundColor: getColorByIndex(i),
      data: [],
    };

    // for each group, loop through each label to generate stacked data
    labels.forEach((label, i) => {
      // get the records that match this label
      let records = recordsByXValueString.get(label);

      records.forEach((record) => {
        // init the array for each label value
        dataset.data[i] = dataset.data[i] || 0;

        // if the record matches the value, increment the dataset
        if (dataset.label == record.getCellValueAsString(groupField)) {
          dataset.data[i]++;
        }
      });
    });

    // append the stacked segment to the data structure
    data.datasets.push(dataset);
  });

  return data;
}

// function that supplies data to chart.js
function getChartData({ records, xField, groupField }) {
  // create a map from records into x values
  const recordsByXValueString = mapXValues(records, xField);

  // determine the labels for the x axis
  const labels = generateLabels(recordsByXValueString);

  // determine the possible grouped values
  const groups = getGroups(records, groupField);

  // combine the records, labels, and groups into the chart.js
  const chartData = calculateChartData(
    recordsByXValueString,
    groupField,
    labels,
    groups
  );

  return chartData;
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

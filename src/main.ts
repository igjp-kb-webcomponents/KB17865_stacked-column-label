import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";

import { ModuleManager, DataTemplateMeasureInfo, DataTemplateRenderInfo, DataTemplatePassInfo } from "@infragistics/igniteui-webcomponents-core";
import {
  IgcDataChartAnnotationModule,
  IgcDataChartCategoryCoreModule,
  IgcDataChartCategoryModule,
  IgcDataChartCoreModule,
  IgcDataChartInteractivityModule,
  IgcDataChartStackedModule,
  IgcStackedFragmentSeriesModule,
  IgcColumnFragmentModule,
  IgcDataChartComponent,
  IgcNumericYAxisComponent,
  IgcStackedFragmentSeriesComponent
} from "@infragistics/igniteui-webcomponents-charts";
ModuleManager.register(
  IgcDataChartCoreModule,
  IgcDataChartCategoryCoreModule,
  IgcDataChartCategoryModule,
  IgcDataChartInteractivityModule,
  IgcDataChartAnnotationModule,
  IgcDataChartStackedModule,
  IgcStackedFragmentSeriesModule,
  IgcColumnFragmentModule);

const sampleData = [
  { Label: "Item A", Value1: 30, Value2: 21, Value3: 23, Value4: 20, Value5: 50 },
  { Label: "Item B", Value1: 20, Value2: 50, Value3: 13, Value4: 20, Value5: 45 },
  { Label: "Item C", Value1: 78, Value2: 12, Value3: 50, Value4: 30, Value5: 20 },
  { Label: "Item D", Value1: 50, Value2: 50, Value3: 30, Value4: 8, Value5: 21 },
  { Label: "Item E", Value1: 10, Value2: 32, Value3: 25, Value4: 102, Value5: 10 },
];

const stackedColumnChart = document.getElementById('stackedColumnChart') as IgcDataChartComponent;
stackedColumnChart.dataSource = sampleData;

const getMarker = (valueMemberPath: any, yAxis: IgcNumericYAxisComponent) => {
  return {
    measure: function (measureInfo: DataTemplateMeasureInfo) {
      const context = measureInfo.context;
      const height = context.measureText("M").width;
      const width = context.measureText("0.00").width;
      measureInfo.width = width;
      measureInfo.height = height;
    },
    render: function (renderInfo: DataTemplateRenderInfo) {
      let ctx = renderInfo.context;
      let x = renderInfo.xPosition;
      let y = renderInfo.yPosition;

      const dataItem = renderInfo.data.item;
      if (dataItem === null) return;

      const currentValue = dataItem[valueMemberPath];
      const fragmentHeight = yAxis.scaleValue(yAxis.actualMaximumValue - currentValue);
      ctx.fillStyle = "black";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.beginPath();
      ctx.fillText(currentValue, x, y + (fragmentHeight / 2));
    },
    passStarting: (info: DataTemplatePassInfo) => { },
    passCompleted: (info: DataTemplatePassInfo) => { }
  };
}

const yAxis = document.getElementById('yAxis') as IgcNumericYAxisComponent;
const value1Series = document.getElementById('value1Series') as IgcStackedFragmentSeriesComponent;
value1Series.markerTemplate = getMarker("Value1", yAxis);
const value2Series = document.getElementById('value2Series') as IgcStackedFragmentSeriesComponent;
value2Series.markerTemplate = getMarker("Value2", yAxis);
const value3Series = document.getElementById('value3Series') as IgcStackedFragmentSeriesComponent;
value3Series.markerTemplate = getMarker("Value3", yAxis);
const value4Series = document.getElementById('value4Series') as IgcStackedFragmentSeriesComponent;
value4Series.markerTemplate = getMarker("Value4", yAxis);
const value5Series = document.getElementById('value5Series') as IgcStackedFragmentSeriesComponent;
value5Series.markerTemplate = getMarker("Value5", yAxis);


import "../style/_global.scss";
import "../style/_vars.scss";
import "../style/financeStyles/salary_n_expenses.scss";
import {useQuery} from "react-query";
import {getT1Data} from "./statisticComponents/Statistic/StatisticFunctions/GetStatT1Data.tsx";
import Table1 from "./statisticComponents/Statistic/StatisticTable1/Table1.tsx";
import {getT3Data} from "./statisticComponents/Statistic/StatisticFunctions/GetStatT3Data.tsx";
import Table3 from "./statisticComponents/Statistic/StatisticTable3/Table3.tsx";
import {T3Type, StatData} from "./statisticComponents/Statistic/StatT3Data.ts";
import {T1Type} from "./statisticComponents/Statistic/StatT1Data.ts";
import React, {useMemo} from "react";
import {Column} from "react-table";
import {Table1DataType} from "./statisticComponents/Statistic/StatisticTable1/Table1Values.ts";
import MainTableColumns from "./statisticComponents/Statistic/StatisticTable1/Table1Columns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";

interface statTableLayoutProps {
    token: string | null;
}

const StatisticLayout: React.FC<statTableLayoutProps> = ({token}) => {
    const {data: table1Data, isLoading: t1Loading, isError: t1Error} = useQuery('table1Data',() => getT1Data(token));
    const {data: table3Data, isLoading: t3Loading, isError: t3Error} = useQuery('table3Data', () => getT3Data(token));

    function transformData(data: T3Type[]): StatData[] {
    const transformedData: StatData[] = [];

    // Определяем поля, которые нужно обработать
    const fields = [
        'salary_Зарплаты',
        'details_Запчасти',
        'consumables_Расходники',
        'returns_Возвраты',
        'paint_Краска',
        'marketing_Реклама',
        'rent_Аренда',
        'taxes_Налоги',
        'maintenance_Обслуживание',
        'variable_Переменные расх.',
        'const_Постоянные расх.',
        'income_Доход'
    ];

    // Проходим по каждому полю и создаем соответствующий объект row
    fields.forEach(field => {
        const row: StatData = {
            value: field.split("_")[0],
            january: null,
            february: null,
            march: null,
            april: null,
            mai: null,
            june: null,
            july: null,
            august: null,
            sep: null,
            oct: null,
            november: null,
            december: null,
            row_value: field.split("_")[1],
        };

        // Заполняем значения для каждого месяца
        data.forEach((item, index) => {
            const monthKey = Object.keys(row)[index + 1];
            if (monthKey) {
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                row[monthKey] = item[field.split("_")[0] as keyof T3Type]; // Присваиваем значение из исходного объекта
            }
        });

        transformedData.push(row); // Добавляем заполненный row в массив результатов
    });

    return transformedData;
}

  function convertToStatData(data: T1Type): StatData[] {

    const statDataArray: StatData[] = [];

    const formatValue = (value: number | null, isPercentage: boolean): string | number => {
        if (value === null || value === 0) return 0;
        const roundedValue = Math.round(value).toString();
        return isPercentage ? roundedValue + "%" : roundedValue;
    };

    for (const [key, monthlyData] of Object.entries(data)) {
        if (typeof monthlyData === 'object' && monthlyData !== null) {
            const statDataEntry: StatData = {
                value: key,
                row_value: key === "rent" ? "Рентабельность" :
                                key === "cost" ? "Расходы" :
                                    key === "monthlyCosts" ? "Ежемесячные расходы" :
                                        key === "totalDbr" ? "Общий DBR" :
                                            key === "totalRevenue" ? "Еженедельный доход" : "Unknown Error",
                january: formatValue(Number(monthlyData[0]), key === "rent" || key === "cost"),
                february: formatValue(Number(monthlyData[1]), key === "rent" || key === "cost"),
                march: formatValue(Number(monthlyData[2]), key === "rent" || key === "cost"),
                april: formatValue(Number(monthlyData[3]), key === "rent" || key === "cost"),
                mai: formatValue(Number(monthlyData[4]), key === "rent" || key === "cost"),
                june: formatValue(Number(monthlyData[5]), key === "rent" || key === "cost"),
                july: formatValue(Number(monthlyData[6]), key === "rent" || key === "cost"),
                august: formatValue(Number(monthlyData[7]), key === "rent" || key === "cost"),
                sep: formatValue(Number(monthlyData[8]), key === "rent" || key === "cost"),
                oct: formatValue(Number(monthlyData[9]), key === "rent" || key === "cost"),
                november: formatValue(Number(monthlyData[10]), key === "rent" || key === "cost"),
                december: formatValue(Number(monthlyData[11]), key === "rent" || key === "cost"),
            };
            statDataArray.push(statDataEntry);
        } else {
            // console.warn(Expected an object for ${key}, but got ${monthlyData});
        }
    }

    return statDataArray;
}

    const initialNewElementState: StatData = {
        value: null,
        row_value: null,
        january: null,
        february: null,
        march: null,
        april: null,
        mai: null,
        june: null,
        july: null,
        august: null,
        sep: null,
        oct: null,
        november: null,
        december: null,
    }

    const skeletonData = Array.from({ length: 5 }, () => ({ ...initialNewElementState }));

    const skeletonData2 = Array.from({ length: 12 }, () => ({ ...initialNewElementState }));

    const columns: Column<Table1DataType>[] = useMemo (() => MainTableColumns,[]);

    if(t1Loading || t3Loading) {
        return (
            <div>
                <div>
                    <SkeletonTable data={skeletonData} columns={columns}/>
                    <SkeletonTable data={skeletonData2} columns={columns}/>
                </div>
            </div>);
    }else if (t1Error || t3Error) {
        return (
            <div>
                <h1>Ошибка при получении данных</h1>
            </div>
        );
    }else if(table1Data !== undefined && table3Data !== undefined){
        return (
            <div>
                <div>
                    <Table1 table1Data={convertToStatData(table1Data)}/>
                    <Table3 table3Data={transformData(table3Data)}/>
                </div>
            </div>
        );
    }


}

export default StatisticLayout;

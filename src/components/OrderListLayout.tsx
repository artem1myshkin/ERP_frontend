import React, {useEffect, useMemo, useState} from 'react';
import "../style/partsStyles/parts__container.scss";
import GeneralOrderTable from "./OrderList/Tables/GeneralOrderTable/GeneralOrderTable.tsx";
import {useQuery} from "react-query";
import {getWorkPartsData} from "./OrderList/Functions/GetWorkParts.ts";
import WorkPartsMainTable from "./OrderList/Tables/WorkPartsTable/WorkPartsMainTable.tsx";
import {getPartsOrderData} from "./OrderList/Functions/GetOrderParts.ts";
import OrderPartsMainTable from "./OrderList/Tables/OrderPartsTable/OrderPartsMainTable.tsx";
import {Column} from "react-table";
import {WorkPartsMainTableType} from "./OrderList/Tables/WorkPartsTable/WorkPartsValues.ts";
import WorkPartsColumns from "./OrderList/Tables/WorkPartsTable/WorkPartsColumns.ts";
import WorkerColumns from "./OrderList/Tables/WorkersTable/WorkersTableColumns.ts";
import {OrderActType} from "./listComponents/OrderAct.ts";
import {OrderActListType} from "./listComponents/OrderActList.ts";
import {OrderOutfitType} from "./listComponents/OrderOutfit.ts";
import {PriceType} from "./listComponents/PricesType.ts";
import {DetailsType} from "./listComponents/DetailsType.ts";
import {getCarById} from "./OrderList/Functions/GetCarById.ts";
import {DetailsType2} from "./listComponents/DetailsType2.ts";
import {getSalaryByCarId} from "./OrderList/Functions/GetSalaryByCarId.ts";
import SalaryOrderTable from "./OrderList/Tables/SalaryOrderTable/SalaryOrderTable.tsx";
import {EmployeesSalaryType} from "./OrderList/EmployeesSalaryType.ts";
import {getStoList} from "./SelectionServiceStation/SelectionServiceStationFunction/getStoLIst.ts";
import {getServiceInfo} from "./infoAboutServiceStation/Functions/getServiceInfo.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
import MainGeneralTableColumns from "./OrderList/Tables/GeneralOrderTable/GeneralTableColumns.ts";
import {MainGeneralTableDataType} from "./OrderList/Tables/GeneralOrderTable/GeneralTableType.ts";
import OrderPartsColumns from "./OrderList/Tables/OrderPartsTable/OrderPartsColumns.ts";
import {OrderPartsTableType} from "./OrderList/Tables/OrderPartsTable/OrderPartsValues.ts";

interface OrderListProps {
    token: string | null;
    selectedCarId: number | null;
}

const OrderListLayout: React.FC<OrderListProps> = ({token, selectedCarId }) => {

    const {data: workPartsData, isLoading: isLoadingWorkParts, isError: isErrorWorkParts, refetch: refetchWorkParts} = useQuery("workPartsData", () => getWorkPartsData(token, selectedCarId))
    const {data: orderPartsData, isLoading: isLoadingOrderParts, isError: isErrorOrderParts, refetch: refetchOrderParts} = useQuery("orderPartsData", () => getPartsOrderData(token, selectedCarId))
    const {data: selectedCar, isLoading: isLoadingCar, isError: isErrorCar, refetch: refetchCar} = useQuery("selectedCar", () => getCarById(token, selectedCarId));
    const {data: salaryData, isLoading: isLoadingSalary, isError: isErrorSalary, refetch: refetchSalary} = useQuery("salaryOrder", ()=>getSalaryByCarId(token, selectedCarId));
    const [details, setDetails] = useState<number>(0);
    const [price, setPrice] = useState<number>(0);
    const [currSalaryTotal, setCurrSalaryTotal] = useState<number>(0)

    const initialNewActState: OrderActType = {
        car:  null,
        car_owner: null,
        car_owner_contact: null,
        work_performed: null,
        cost_of_work_and_spare_parts: null,
        cost_of_spare_parts_from_the_customer: null,
        an_advance_payment_has_been_made: null,
    }
    const initialNewListState: OrderActListType = {
        car: null,
        car_owner: null,
        car_owner_contact: null,
        details: [],
        details_worker: [],
        details_length: null,
        total_works: null,
        total_details: null,
        total_discount: null,
    }
    const initialPricesState: PriceType = {
        part: null,
        type_of_work: null,
        repair: null,
        su: null,
        rs: null,
        painting_and_polishing: null,
    }
    const initialNewOutfitState: OrderOutfitType = {
        car: null,
        car_owner: null,
        car_owner_contact: null,
        details: [],
        prices: initialPricesState,
        employees: [],
    }

    const [selectedStoId, setSelectedStoId] = useState<number | null>(null);

    // Получаем список автосервисов
    const { data: stoListData} = useQuery(
        "stoListData",
        () => getStoList(token)
    );

    // Получаем информацию о выбранном автосервисе
    const { data: serviceData} = useQuery(
        ["serviceData", selectedStoId],
        () => getServiceInfo(token, (selectedStoId ?? 0)),
        {
            enabled: !!selectedStoId,
        }
    );

    // Автоматически выбираем первый автосервис при загрузке списка
    useEffect(() => {
        if (stoListData && !selectedStoId) {
            setSelectedStoId(stoListData.sto_id);
        }
    }, [stoListData, selectedStoId]);

    const [formDataAct, setFormDataAct] = useState<OrderActType>(initialNewActState);
    const [formDataList, setFormDataList] = useState<OrderActListType>(initialNewListState);
    const [formDataOutfit, setFormDataOutfit] = useState<OrderOutfitType>(initialNewOutfitState);

    const addUniqueParts = () => {
        if (!workPartsData) {
            return;
        }
        const workPartsMapped: DetailsType[] = workPartsData.map((item) => ({
            part: item.name ?? "",
            removalInstallation: item.work_type ?? "",
            repairWork: item.repair_work ?? "",
            repairMaterials: (item.repair_work ?? 0)* 0.6 == 0 ? "" : Math.round((item.repair_work ?? 0)* 0.6),
            paintWork: item.paint_work ?? "",
            paintCost: (item.paint_work ?? 0)* 0.6 == 0 ? "" : Math.round((item.paint_work ?? 0)* 0.6),
            paintMaterials: (item.paint_work ?? 0)* 1.1 == 0 ? "" : Math.round((item.paint_work ?? 0)* 1.1),
            total: item.total_cost ?? "",
        }));

        const workPartsMapped2: DetailsType2[] = workPartsData.map((item) => ({
            part: item.name ?? "",
            type_of_work: item.work_type ?? "",
            repair: item.repair_hours ?? "",
            su: item.installation_hours ?? "",
            rs: item.RS_hours ?? "",
            painting_and_polishing: item.paint_hours ?? "",
        }));

        const pricesCount: PriceType = {
            part: "",
            type_of_work: "",
            repair: workPartsMapped2.reduce((sum, item) => sum + Number(item.repair) * 400, 0),
            su: workPartsMapped2.reduce((sum, item) => sum + Number(item.su) * 400, 0),
            rs: workPartsMapped2.reduce((sum, item) => sum + Number(item.rs) * 400, 0),
            painting_and_polishing: workPartsMapped2.reduce((sum, item) => sum + Number(item.painting_and_polishing) * 400, 0),
        };

        const workPartsTotal: number = workPartsData.reduce((acc, part) => {
            return acc + Number(part.total_cost ?? 0);
        }, 0);

        setPrice(workPartsTotal);

        if(!orderPartsData){
            return;
        }

        const orderPartsMapped: DetailsType[] = orderPartsData.map((item)=> ({
            part: item.name ?? "",
            removalInstallation: "Заказать",
            repairWork: "",
            repairMaterials: "",
            paintWork: "",
            paintCost: "",
            paintMaterials: "",
            total: item.cost_client ?? "",
        }));

        const orderPartsTotal: number = orderPartsData.reduce((acc, part) => {
            return acc + (Number(part.cost_client));
        }, 0);

        setDetails(orderPartsTotal);

        setFormDataList((prevState) => ({
            ...prevState,
            details: workPartsMapped,
            details_worker: orderPartsMapped,
            details_length: workPartsData.length,
            total_works: Number(workPartsTotal),
            total_details: Number(details),
            total_discount: selectedCar ? selectedCar.prepayment : null,
        }));

        setFormDataOutfit((prevState) => ({
            ...prevState,
            details: workPartsMapped2,
            prices: pricesCount,
        }));
    }

    useEffect(() => {
        if (!selectedCar) {
            return
        }
        setFormDataAct({
            car:  selectedCar.name,
            car_owner: selectedCar.contacts,
            car_owner_contact: selectedCar.client_name,
            work_performed: "Согласно Акта осмотра",
            cost_of_work_and_spare_parts: selectedCar.price,
            cost_of_spare_parts_from_the_customer: details,
            an_advance_payment_has_been_made: selectedCar.prepayment,
        })
        setFormDataList(prevState => ({
            ...prevState,
            car:  selectedCar.name,
            car_owner: selectedCar.contacts,
            car_owner_contact: selectedCar.client_name,
            details_length: workPartsData ? workPartsData.length : null,
        }))
        setFormDataOutfit(prevState => ({
            ...prevState,
            car:  selectedCar.name,
            car_owner: selectedCar.contacts,
            car_owner_contact: selectedCar.client_name,
        }))
        addUniqueParts();
    }, [selectedCar, details]);

    useEffect(() => {
        if (!salaryData) return
        const employeesSalary: EmployeesSalaryType[] = salaryData.map((item) => ({
            name: item.full_name ?? "",
            salary: item.earned ?? 0,
        }))
        setFormDataOutfit(prevState => ({
            ...prevState,
            employees: employeesSalary,
        }))
    }, [salaryData]);

    useEffect(() => {
        addUniqueParts()
    }, [workPartsData, orderPartsData]);

    const handleRefetchWorkParts = async (): Promise<void> => {
        await refetchWorkParts();
    };

    const handleRefetchOrderParts = async (): Promise<void> => {
        await refetchOrderParts();
    }

    const handleRefetchCars = async (): Promise<void> => {
        await refetchCar();
    }

    const handleRefetchSalary = async (): Promise<void> => {
        await refetchSalary();
    }

    const columns: Column<WorkPartsMainTableType>[] = useMemo(() => WorkPartsColumns, []);

    const columns_2: Column<WorkPartsMainTableType>[] = useMemo(() => WorkerColumns, []);
    const generalColumns: Column<MainGeneralTableDataType>[] = useMemo(() => MainGeneralTableColumns as Column<MainGeneralTableDataType>[], []);
    const orderPartsColumns: Column<OrderPartsTableType>[] = useMemo(() => OrderPartsColumns as Column<OrderPartsTableType>[], []);
    const generalSkeletonData: MainGeneralTableDataType[] = useMemo(() => (
        Array.from({ length: 1 }, () => ({
            id: null,
            version: null,
            user_login: null,
            name: null,
            contacts: null,
            priem: null,
            in_plan: null,
            in_fact: null,
            out_plan: null,
            out_fact: null,
            price: null,
            prepayment: null,
            info: null,
            detail: null,
            details: null,
            status: null,
            pay_type: null,
            costs: null,
            materials: null,
            paint: null,
            employeeSalary: null,
            full_name: null,
            full_in: null,
            full_out: null,
            client_name: null,
            prepayment_paytipe: null,
            is_deleted: null,
            dbr: null,
            employeePay: null,
            profit: null,
            detailStatus: null,
        }))
    ), []);
    const workPartsSkeletonData: WorkPartsMainTableType[] = useMemo(() => (
        Array.from({ length: 6 }, () => ({
            id: null,
            version: null,
            car_id: null,
            name: null,
            repair_work: null,
            repair_materials: null,
            paint_work: null,
            paint_costs: null,
            paint_materials: null,
            total_cost: null,
            work_type: null,
            repair_hours: null,
            installation_hours: null,
            RS_hours: null,
            paint_hours: null,
            is_deleted: null,
            is_changed: null,
            is_total_edited: null,
        }))
    ), []);
    const orderPartsSkeletonData: OrderPartsTableType[] = useMemo(() => (
        Array.from({ length: 4 }, () => ({
            car_id: null,
            cost_client: null,
            id: null,
            in_f: null,
            in_p: null,
            name: null,
            p_date: null,
            price: null,
            user_login: null,
            version: null,
            is_deleted: null,
        }))
    ), []);

    useEffect(() => {
        console.log("selectedCar", serviceData)
    }, [serviceData?.hour_price]);

    if (isLoadingWorkParts || isLoadingOrderParts || isLoadingCar || isLoadingSalary) {
        return (
            <div>
                <SkeletonTable data={generalSkeletonData} columns={generalColumns} />
                <SkeletonTable data={workPartsSkeletonData} columns={columns} />
                <SkeletonTable data={orderPartsSkeletonData} columns={orderPartsColumns} />
                <SkeletonTable data={workPartsSkeletonData} columns={columns_2} />
            </div>
        )
    }

    if (isErrorWorkParts || isErrorOrderParts || isErrorCar || isErrorSalary) {
        return (
            <>
                <p>Ошибка при загрузке...</p>
            </>
        )
    }

    if (!workPartsData || !orderPartsData || !selectedCar || !salaryData || !serviceData) {
        return (
            <>
            <p>Ошибка при загрузке...</p>
        </>
        )
    }

    return (
        <div>
                <GeneralOrderTable
                    data={[selectedCar]}
                    actData={formDataAct}
                    token={token}
                    handleRefetch={handleRefetchCars}
                    details={details}
                    price={price}
                />
                <WorkPartsMainTable
                    currTotalSalary={currSalaryTotal}
                    workPartsData={workPartsData}
                    token={token}
                    handleRefetch={handleRefetchWorkParts}
                    carId={selectedCar.id}
                    columns={columns}
                    tableType={"workParts"}
                    formDataOutfit={formDataOutfit}
                    stoData={serviceData}
                />
                <OrderPartsMainTable
                    orderPartsData={orderPartsData}
                    token={token}
                    handleRefetch={handleRefetchOrderParts}
                    handleRefetchCars={handleRefetchCars}
                    carId={selectedCar.id}
                    orderList={formDataList}
                    actData={formDataAct}
                />
                <WorkPartsMainTable
                    currTotalSalary={currSalaryTotal}
                    workPartsData={workPartsData}
                    token={token}
                    handleRefetch={handleRefetchWorkParts}
                    carId={selectedCar.id}
                    columns={columns_2}
                    tableType={"workers"}
                    formDataOutfit={formDataOutfit}
                    stoData={serviceData}
                />
                <SalaryOrderTable
                    setCurrSalaryTotal={setCurrSalaryTotal}
                    salaryOrderData={salaryData}
                    handleRefetch={handleRefetchSalary}
                    carId={selectedCarId}
                    token={token}
                    carName={selectedCar.name}
                />
        </div>
            );
            };

            export default OrderListLayout;

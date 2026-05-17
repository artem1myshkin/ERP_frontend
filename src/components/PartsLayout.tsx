import React, {useMemo, useState, useEffect} from "react";
import "../style/_global.scss";
import "../style/_vars.scss";
import "../style/partsStyles/parts__container.scss";
import Header from "./TablesComponents/Header.tsx";
import { getPartsData } from "./partsComponents/partsFunctions/GetPartsData.tsx";
import {useInfiniteQuery} from "react-query";
import MainTable from "./partsComponents/MainTable/MainTable.tsx";
import {PartsType} from "./partsComponents/partsData.ts";
import {Column} from "react-table";
import {MainTableDataType} from "./partsComponents/MainTable/MainTableValues.ts";
import MainTableColumns from "./partsComponents/MainTable/MainTableColumns.ts";
import SkeletonTable from "./TablesComponents/SkeletonTable.tsx";
import {getInitialParam} from "./partsComponents/partsFunctions/getInitialPageParam.ts";

interface PartsLayoutProps {
    token: string | null;
}

const PAGE_SIZE = 70;

const PartsLayout: React.FC<PartsLayoutProps> = ({ token }) => {
    const [maxCount, setMaxCount] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (!token) return;
        getInitialParam(token).then(count => {
            console.log(`[PartsLayout] maxCount loaded: ${count}`);
            setMaxCount(count);
        }).catch(error => {
            console.error('[PartsLayout] Не удалось получить maxCount:', error);
        });
    }, [token]);

    const {
        data: partsData,
        isLoading,
        isError,
        refetch,
        fetchNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery(
        "partsData",
        async ({ pageParam = maxCount }) => {
            console.log(`[PartsLayout] Fetching page | pageParam=${pageParam} | pages so far: ...`);
            return await getPartsData(token, Number(pageParam));
        },
        {
            enabled: maxCount !== undefined,
            staleTime: Infinity,
            getNextPageParam: (_lastPage, pages) => {
                const nextPage = (maxCount ?? 0) - pages.length * PAGE_SIZE;
                console.log(`[getNextPageParam] pages=${pages.length} → next=${nextPage > 0 ? nextPage : 'STOP'}`);
                return nextPage > 0 ? nextPage : undefined;
            },
        }
    );

    const initialNewPartState: PartsType = {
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
        car_name: null,
        full_name: null,
        count: null,
        is_deleted: null,
    };

    const skeletonData = Array.from({ length: 70 }, () => ({ ...initialNewPartState }));

    const columns: Column<MainTableDataType>[] = useMemo(() => MainTableColumns, []);

    const flattenedPartsData: PartsType[] = useMemo(
        () => partsData?.pages.slice().reverse().flat().filter((p): p is PartsType => p !== undefined) ?? [],
        [partsData]
    );

    const handleRefetch = async (): Promise<void> => {
        await refetch();
    };

    if (isLoading || maxCount === undefined) {
        return (
            <div>
                <div className="header_container">
                    <Header pageName={'parts'}/>
                </div>
                <SkeletonTable data={skeletonData} columns={columns}/>
            </div>
        );
    } else if (isError) {
        return (
            <div>
                <div className="header_container">
                    <Header pageName={'parts'}/>
                </div>
                <h1>Ошибка при получении данных</h1>
            </div>
        );
    } else {
        if (!partsData) {
            return (
                <div>
                    <div className="header_container">
                        <Header pageName={'parts'}/>
                    </div>
                    <h1>Данные не загружены</h1>
                </div>
            );
        } else {
            return (
                <div>
                    <div className="header_container">
                        <Header pageName={'parts'} />
                    </div>
                        <MainTable
                            token={token}
                            partsData={flattenedPartsData}
                            handleRefetch={handleRefetch}
                            fetchNextPage={fetchNextPage}
                            isFetchingNextPage={isFetchingNextPage}
                        />
                </div>
            );
        }
    }
};

export default PartsLayout;

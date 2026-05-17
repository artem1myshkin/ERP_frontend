import "../../style/statisticStyles/change-stat-page.scss";
import React from "react";

interface ChangesStatisticPageProps {
    isStatistic:  string
    setIsStatistic: React.Dispatch<React.SetStateAction<string>>
}

const ChangesStatisticPage: React.FC<ChangesStatisticPageProps> = ({
                                                                         isStatistic, setIsStatistic
                                                               }) => {

    return (
        <div className="change-stat-page">
            <div className="table-container">
                <div className="change-stat-page__inner">

                    <div className="change-stat-page__name">
                        <h3
                            className={`change-stat-page__stat ` + (isStatistic == "statistic" ? 'active-name': '')}
                            onClick={() => {
                                setIsStatistic("statistic");
                            }}
                        >
                            PnL
                        </h3>

                        <h3
                            className={`change-stat-page__kpi ` + (isStatistic == "kpi" ? 'active-name': '')}
                            onClick={() => {
                                setIsStatistic("kpi");
                            }}
                        >
                            KPI
                        </h3>

                    </div>


                </div>

            </div>

        </div>
    );
}


export default ChangesStatisticPage;
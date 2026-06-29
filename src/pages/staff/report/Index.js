import { Bar, Line } from "react-chartjs-2"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";
import Authorize from "../../../components/Authorize"
import StaffLayout from "../Layout"
import { Chart,
        CategoryScale,
        LinearScale,
        BarElement,
        Title,
        Tooltip,
        Legend,
        PointElement,
        LineElement } from "chart.js"
import { useContext, useEffect, useMemo, useState } from "react"
import ReportService from "../../../services/Report"
import { PublicContext } from "../../../components/provider/staff/PublicProvider"
import dayjs from "dayjs";

Chart.register({
        CategoryScale,
        LinearScale,
        BarElement,
        Title,
        Tooltip,
        PointElement,
        Legend,
        LineElement
})

const IndexReport = () => {

        const [startDate, setStartDate] = useState(null);
        const [endDate, setEndDate] = useState(null);
        const [reportData,setReportData] = useState([]);
        const { setAlert, setDeleteModal, handleLogout } = useContext(PublicContext);
        const Report = new ReportService();
        useEffect(() => {

        Report.index()
                .then((res) => {

                updateReportData(res.data);

                })
                .catch((e) => {

                if (e.response?.status === 401)
                        handleLogout();

                setAlert({
                        msg: e.message
                });

                });

        }, []);

        const updateReportData = (data) => {
        setReportData({
                ...data,
                popular_products: Object.values(data.popular_products ?? {})
        });
        }

  const submitForm = async () => {

    try {

        const res = await Report.filter(

            dayjs(startDate).format('YYYY-MM-DD'),

            dayjs(endDate).format('YYYY-MM-DD')

        );

        updateReportData(res.data);

    }

    catch (e) {

        if (e.response?.status === 401)
            handleLogout();

        setAlert({

            type: 'error',

            msg:
                e.response?.data?.message
                ?? e.message

        });

    }

}
const data = useMemo(() => ({

    labels:
        reportData.monthly_sell?.map(
            m => m.solar_month_fa
        ),

    datasets: [

        {

            label: 'فروش ماهانه',

            data:
                reportData.monthly_sell?.map(
                    m => m.count
                ),

            backgroundColor:
                'rgb(3,90,252)'

        }

    ]

}), [reportData]);

        const PopularProducts = {
                labels : reportData.popular_products?.map(p => p.product.name.slice(0,10)),
                datasets : [
                        {
                                label : 'کالاهای پر فروش',
                                data : reportData.popular_products?.map(p => p.count),
                                backgroundColor : 'rgb(3, 90, 252)'
                        }
                ]
        }

        const LowCountProduct = {
                labels : reportData.low_products?.map(p => p.name.slice(0,10)),
                datasets : [
                        {
                                label : 'کالا های رو به اتمام',
                                data : reportData.low_products?.map(p => p.count),
                                backgroundColor : 'rgb(252, 3, 132)'
                        }
                ]
        }

        const comparisonData = {
                labels: reportData.yearly_sell?.map(y => y.year),
                 datasets: [{
                        label: 'فروش سالیانه',
                        data: reportData.yearly_sell?.map(y => y.count), // [100, 150, 200]
                        borderColor: 'blue',
                        backgroundColor: 'rgba(0,0,255,0.1)',
                }]
                };
        const TopCustomers = {
                labels : reportData.top_customers?.map(p => p.person.community),
                datasets : [
                        {
                                label : 'مشتری های برتر',
                                data : reportData.top_customers?.map(p => p.count),
                                backgroundColor : 'rgb(0, 179, 152)'
                        }
                ]
        }

        return (
                <Authorize permission={"read-reports"}>
                        <StaffLayout>
                                <div className="h-20 w-full">
                                        <div className="flex gap-x-4 h-full items-center px-4">
                                               <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
                                                        <DatePicker
                                                                className="border-gray-300 border text-sm rounded-lg w-3/12 h-10 bg-white  focus:border-gray-600 outline-none px-4"
                                                                label="انتخاب تاریخ شروع"
                                                                value={startDate}
                                                                onChange={(newValue) => setStartDate(newValue)}
                                                                slotProps={{
                                                                textField: {
                                                                        size: 'small',
                                                                }
                                                                }}
                                                                sx={{
                                                                        '& .MuiInputAdornment-root': {
                                                                        order: -1
                                                                        }
                                                                }}
                                                        />
                                                </LocalizationProvider>
                                                <LocalizationProvider dateAdapter={AdapterDateFnsJalali}>
                                                        <DatePicker
                                                                className="border-gray-300 border text-sm rounded-lg w-3/12 h-10 bg-white  focus:border-gray-600 outline-none px-4"
                                                                label="انتخاب تاریخ پایان"
                                                                value={endDate}
                                                                onChange={(newValue) => setEndDate(newValue)}
                                                                slotProps={{
                                                                textField: {
                                                                        size: 'small',
                                                                }
                                                                }}
                                                                sx={{
                                                                        '& .MuiInputAdornment-root': {
                                                                        order: -1
                                                                        }
                                                                }}
                                                        />
                                                </LocalizationProvider>
                                                <button
                                                        onClick={submitForm}
                                                        className="bg-blue-700 hover:bg-blue-800 rounded-lg px-4 py-2 text-white shadow-lg"
                                                        >
                                                        جستجو
                                                </button>
                                        </div>
                                </div>
                                <div className="w-full grid grid-cols-3 gap-5">
                                        <div>
                                                <Bar data={data}/>
                                        </div>
                                        <div>
                                                <Bar data={PopularProducts}/>
                                        </div>
                                        <div>
                                                <Bar data={LowCountProduct}/>
                                        </div>
                                        <div>
                                                <Line data={comparisonData}/>
                                        </div>
                                        <div>
                                                <Bar data={TopCustomers}/>
                                        </div>
                                </div>
                        </StaffLayout>
                </Authorize>
        )
}

export default IndexReport
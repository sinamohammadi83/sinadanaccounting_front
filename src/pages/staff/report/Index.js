import { Bar, Line } from "react-chartjs-2"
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
import { useContext, useEffect, useState } from "react"
import ReportService from "../../../services/Report"
import { PublicContext } from "../../../components/provider/staff/PublicProvider"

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

        const [reportData,setReportData] = useState([]);
        const { setAlert, setDeleteModal, handleLogout } = useContext(PublicContext);
        const Report = new ReportService();
        useEffect(() => {
                Report.index()
                .then(d => {
                        setReportData({...d.data})
                        console.log(d.data);
                        setReportData(prev => ({...prev,popular_products : Object.values(d.data.popular_products)}))
                })
                .catch(e => {
                        
                        if(e.response?.status === 401)
                                handleLogout()
                        
                        setAlert({
                                msg : e.message
                        })

                })
        },[])

        const data = {
                labels : reportData.monthly_sell?.map(m => m.solar_month_fa),
                datasets : [
                        {
                                label : 'فروش ماهانه',
                                data : reportData.monthly_sell?.map(m => m.count),
                                backgroundColor : 'rgb(3, 90, 252)'
                        }
                ]
        }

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
                                <div className="h-10 w-full">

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
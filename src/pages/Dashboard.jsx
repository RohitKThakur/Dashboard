import { AppSidebar } from "@/components/app-sidebar"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { CardSmall } from "../components/card"
import {
    CircleDollarSign, TrendingUp, TrendingDown, CircleCheck, FileChartColumnIncreasing, X
} from "lucide-react"
import { TableDemo } from "../components/table"

export default function Dashboard() {

    const data = [
        { id: 1, title: "Total Bill Amount", icons: CircleDollarSign, amount: "8,557", status: "13 bills" },
        { id: 2, title: "Settled Amount", icons: TrendingUp, amount: "0", status: "Complete Settlement" },
        { id: 3, title: "Balance Amount", icons: TrendingDown, amount: "0", status: "Pending Payments" },
        { id: 4, title: "Paid Bills", icons: CircleCheck, amount: "0", status: "Complete Settlement" },
        { id: 5, title: "Pending Bills", icons: FileChartColumnIncreasing, amount: "0", status: "Complete Settlement" },
        { id: 6, title: "Rejected Bills", icons: X, amount: "0", status: "Complete Settlement" },
    ]

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                <BreadcrumbItem className="hidden md:block">
                                    <BreadcrumbLink href="#">
                                        Financial Dashboard
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                {/* <BreadcrumbSeparator className="hidden md:block" /> */}
                                {/* <BreadcrumbItem>
                                    <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                                </BreadcrumbItem> */}
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <div className="flex flex-1 flex-col p-4 pt-0">
                    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                        {data.map((item) => (
                            <div key={item.id} className="rounded-xl">
                                <CardSmall
                                    title={item.title}
                                    icons={<item.icons className="w-6 h-6 text-green-500" />}
                                    amount={item.amount}
                                    status={item.status}
                                />
                            </div>
                        ))}
                    </div>
                    <div className=" min-h-screen flex flex-col-1 rounded-xl md:min-h-min gap-5 relative top-5">
                        <TableDemo />
                        <TableDemo />
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}

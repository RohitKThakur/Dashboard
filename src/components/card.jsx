import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function CardSmall({ title, icons, amount, status }) {

    return (
        <Card size="sm" className="mx-auto w-full max-w-sm">
            <CardHeader className="flex">
                <CardTitle>{title}</CardTitle>
                <CardDescription className="relative left-32">
                    {icons}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-2xl">{amount}</p>
                <span className="text-[10px] text-gray-950 font-bold">{status}</span>
            </CardContent>
            {/* <CardFooter>
                <Button variant="outline" size="sm" className="w-full">
                    Action
                </Button>
            </CardFooter> */}
        </Card>
    )
}

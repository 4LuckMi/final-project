type CardProps = {
    title: string;
    value: string | number;
    icon: any;
    bgClass: string;
    textClass?: string;
}

export default function DashboardCard({title, value, icon: Icon, bgClass, textClass = "text-white" }:CardProps){
    return(
    <div className={`p-6 rounded-xl shadow-md border border-white/10 flex items-start justify-between ${bgClass} transition-transform hover:-translate-y-1`}>
        <div>
        <p className={`text-sm font-medium mb-1 opacity-90 ${textClass}`}>{title}</p>
        <h3 className={`text-2xl font-bold ${textClass}`}>{value}</h3>
        </div>
        <div className={`p-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/10 shadow-inner`}>
        <Icon className={`w-6 h-6 ${textClass}`} />
        </div>
    </div>
    )
}
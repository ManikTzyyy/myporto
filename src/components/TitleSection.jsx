export default function TitleSection ({title = 'null', className=""}){

    return (
        <div className={`py-10 font-bold text-6xl ${className}`} >{title}</div>
    )
}
import { index } from "@/routes/clubs";

export default function Index(){
    return (
        <>
        <div>Index pagina clubs</div></>
    )
}

Index.layout = {
    title: "clubs",
    description: "Voeg een club toe",
    href: index()
}

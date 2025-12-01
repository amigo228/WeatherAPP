export default async function Det({ params }) {
    
    return <h1>{(await params).name}</h1>
}
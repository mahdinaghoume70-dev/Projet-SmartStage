
export default function Header ({img}){
    return ( 
        <header className="bg-slate-900 text-white shadow-sm">
      <div className="flex mx-auto max-w-6xl px-4 py-5">
            <img className="w-24 " src={img}/>
                <div className="px-4 max-w-6xl py-5">
                    <h1 className="text-2xl font-bold">
                    SmartStage
                </h1>
                <p className="mt-1 text-sm text-slate-300">
                    Découvrez votre prochain stage 
                </p>
                </div>
                
            </div>
        </header>
    )
}
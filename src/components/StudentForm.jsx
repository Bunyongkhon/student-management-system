export default function Header(){
    return(
        <section className="flex justify-center items-center p-5 gap-3 m-5">
            <div className="bg-white w-[700px] rounded-xl border-1 border-slate-200 p-6">
                <h1 className="font-bold text-lg text-center">Student Grade Management</h1>
                <form className="justify-center pt-2">

                <div className="flex flex-col">
                    <label className="" For="studentName">
                    Student Name
                    </label>
                    <input id="studentName" className="border rounded ml-5 py-2 px-5 w-full" placeholder="Enter Name" type="text" name="studentName"/>
                </div>
                <div className="grid sm:grid-cols-3">
                    <div className="flex flex-col">
                    <label For="khmerScore">Khmer Score</label>
                    <input id="khmerScore" type="Number" className="border rounded ml-5 py-2 px-5"  placeholder="Enter Math Score "/>
                    </div>
                    <div className="flex flex-col">
                    <label For="mathScore">Math Score</label>
                    <input id="mathScore" type="Number" className="border rounded ml-5 py-2 px-5" name="mathScore" placeholder="Enter Math Score "/>
                    </div>
                    <div className="flex flex-col">
                    <label For="englishScore">English Score</label>
                    <input id="englishScore" type="Number" className="border rounded ml-5 py-2 px-5" placeholder="Enter Math Score "/>
                    </div>


                </div>
                <div className="flex justify-end">
                    <button className="p-2 m-2 bg-blue-500 rounded cursor-pointer hover:-translate-y-1">Add Student</button>
                </div>
                </form>
            </div>
        
        </section>
    )
}
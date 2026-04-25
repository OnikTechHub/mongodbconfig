import Link from "next/link";


const Navbar = () => {
    return (
        <div className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-900/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="p-2 text-lg  ">
                    <div className="flex justify-center gap-10">
                        <Link href='/'>Home</Link>
                        <Link href='/Models'>Models</Link>
                        <Link href='/signup'>Signup</Link>
                    </div>
                </div>
            </div>
        </div>



    );
};

export default Navbar;
import logo from '../../assets/images/logo.png';

const FormSidebar = ({ title, tag }) => {
    return (
        <div className="loginSidebar bg-white border-r border-gray-100 px-10 py-16 hidden sm:flex flex-col justify-between items-center w-2/5 min-h-[450px]">
            <div className="flex flex-col gap-3 text-center mt-6">
                <h1 className="font-extrabold text-gray-900 text-2xl tracking-wide uppercase leading-tight">
                    {title}
                </h1>
                <div className="h-0.5 w-16 bg-primary-blue mx-auto my-2 rounded-full"></div>
                <p className="text-primary-blue text-sm font-bold tracking-widest uppercase">
                    {tag}
                </p>
            </div>
            <div className="flex items-center justify-center my-auto py-10 w-full">
                <img 
                    draggable="false" 
                    className="h-32 w-auto object-contain transition-transform duration-300 hover:scale-105" 
                    src={logo} 
                    alt="Cartive Logo" 
                />
            </div>
        </div>
    )
}

export default FormSidebar;
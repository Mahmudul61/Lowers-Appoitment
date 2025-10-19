

import { ToastContainer, toast } from 'react-toastify';

 export const getLawyer = () => {

   
    const lawyer = localStorage.getItem("lawyer")
    if (lawyer) return JSON.parse(lawyer)
    return []


}



export const addLawyers = (lawyer) => {
    const addLayersINArray = getLawyer()
    const isExits = addLayersINArray.find(law=> law.id === lawyer.id)
    if (isExits) toast.warn('Already Book Appointment ', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        
    });
    else{

        addLayersINArray.push(lawyer)
        toast.success('🦄 Book Appointment', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          
        });
        localStorage.setItem("lawyer", JSON.stringify(addLayersINArray))
    }

    
   

}

export const removeLawyer= (id)=>{
    const lawyer = getLawyer()
    const remainingLawyer= lawyer.filter(lawyer=> lawyer.id !== id)
     if (remainingLawyer) toast.warn('Cancel Book Appointment ', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        
    });
    localStorage.setItem("lawyer", JSON.stringify(remainingLawyer))
    return remainingLawyer

}

import React,{useState} from 'react';
import ReactDom from  'react-dom/client';
import './App.css';



function QRCode(){

const[img,setImg]=useState("");
const [loading,setloading]=useState(false);
const[Qr,setQr]=useState("joes")
const[qrSize,setQrSize]=useState("150");

async  function generateQR(){
    setloading(true);
    try{
        const url=`https://api.qrserver.com/v1/create-qr-code/?size=${Number(qrSize)}x${Number(qrSize)}&data=${encodeURIComponent(Qr)}`;
setImg(url);
    }catch(error){
console.error("Error generate  QR Code",error);
    }finally{
        setloading(false);
    }
}


function downloadQR(){
    fetch(img).then((response)=>response.blob()).then((blob)=>{
        const link=document.createElement("a");
        link.href=URL.createObjectURL(blob);
        link.download="qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    }).catch((error)=>console.log("Error download qr code",error));
}


    return(
        <>
        <div className="app-container">
            <h1>QRCode Generator</h1>
        {loading&&<p>please wait....</p>}
            {img && <img src={img} className="QR-img"/>}
            <div>
                <label  htmlFor="dataInput" className="input-label">Data for QR Code</label>
                <input type="text" id="dataInput" value={Qr} onChange={(e)=>setQr(e.target.value)}/>
                                <label  htmlFor="sizeInput" className="input-label">Sizefor QR Code</label>
                                <input type="number" id="sizeInput" placeholder="Enter image size" value={qrSize} onChange={(e)=>setQrSize(e.target.value)}/>
                                <div>
                                <button className="generate-button"  disabled={loading}onClick={generateQR}>Generate QR Code</button>
                                <button className="download-button" onClick={downloadQR}>Download QR Code</button>
</div>
            </div>
        </div>
        
         </>
    );

};


export default QRCode;
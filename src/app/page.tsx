"use client"                                                                
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  function serverless () {
    router.push("/serverless")
  }
  return (
   <main className="flex justify-around font-serif mx-50 mt-36 ">

    
    {/* name */}
    <div className="">
      <h1 className="text-6xl font-semibold py-4">
        Vishal Kumar Geed  
      </h1>
      <h1 className=" px-4 ">平和</h1>
      
{/* what I can do  */}
    <div className="" >
      <h1 className=" text-5xl py-10">
        What I can do ?
      </h1>
      <div className="">



      <ul className="list-outside list-disc ">
  <li className="mr-10 text-xl">Connects frontend and backend systems to create a cohesive and performant application, delivering a seamless experience for the end-user.</li>
  <li className="text-xl">Constructs the brains behind the scenes, creating powerful backends and APIs that handle business logic, manage data, and ensure everything runs smoothly.</li>

</ul>
      </div>

    </div>

{/* What I have done so far ?  */}
<div>
  <h1 className="text-5xl py-10 ">
    What I have done so far ... ?
  </h1>
    {/* Projects list  */}
  <div className="flex justify-between  mb-10">
    {/* first project  */}
      <div className="ring-2 ring-gray-500 p-7 m-2 rounded-2xl shadow-sm shadow-gray-600" onClick={serverless}>
          <h1 className="text-4xl " > Serverless Image Processing on AWS</h1>
          <p className=" italic">
             Serverless image processing application that uses AWS Lambda and S3 to perform editing operations like resizing and cropping on the fly. 
          </p>
      </div>

      {/* second project  */}
      <div className="ring-2 ring-gray-500 p-7 m-2 rounded-2xl shadow-sm shadow-gray-600" onClick={serverless}>
          <h1 className="text-4xl " > Serverless Image Processing on AWS</h1>
          <p className=" italic">
             Serverless image processing application that uses AWS Lambda and S3 to perform editing operations like resizing and cropping on the fly. 
          </p>
      </div>
    

      
  </div>
  
</div>




{/* ending Div */}
    </div>

    {/* links */}
    <div className="py-5 px-3">
      <h2 className="text-2xl py-2 font-mono font-semibold italic ">
        <a href="https://x.com/vishalctx" target="_blank" >X</a>
      </h2>
       <h2 className="text-2xl py-2 italic font-mono font-semibold ">
        <a href="https://github.com/vishal-k-988" target="_blank" >Github</a>
      </h2>
    </div>

   </main>
  );
}

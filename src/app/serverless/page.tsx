import Image from "next/image";

export default function Serverless () {
    return (<>
        <div className=" flex justify-between mx-40 mt-36 ">
           
           {/* left panel  */}
           <div className="px-10">
            <h1 className="font-extrabold font-serif text-5xl" >Serverless Image    Processing on AWS</h1>
            <a href="https://github.com/vishal-k-988" target="_blank">Github</a>
            {/* Image  */}
            <div className="mt-10">
                 <Image
          src="/serverless_image.png" 
          width={800}      
          height={600}     
          alt="Picture of the project " 
        />
            </div>

            {/* description  */}
            <div className="my-10">

            <h1  className="text-xl font-serif py-10">

          
            User can upload their picture and selects on of the 3 options to : resize, reshape, crop , etc online.
             
            
            
                    No need to download any kind of editing software, all the operation are handled                 servelessly over AWS cloud.
            </h1>
         

            <ul className=" list-disc">
                <li> User upload their image  </li>
                <li> Stores in an S3 bucket [origin]</li>
            <li> Lambda function triggers whenever image is being uploaded on S3 Bucket</li>
                <li>Stores the processed image in S3 bucket [destination] </li>
                <li> Help of AWS SDK and showing back to the user via API.</li>
                <li> User can download the processed image file .</li>
               
            </ul>
           

     
            </div>
            


            {/* ending  */}
           </div>
            





            {/* right panel  */}
            <div className="px-20">
                <h1 className="text-2xl font-serif font-semibold pb-7">Technology Used  </h1>
                {/* technology list  */}
                <div>
                    <ul className="list-disc py-2">
                        <li>AWS Lambda </li>
                        <li>React</li>
                        <li>SDK</li>
                        <li>API</li>
                        <li>Amazon Cloud Watch </li>
                        <li>PIL</li>
                        <li>Shadcn</li>

                    </ul>
                </div>
            </div>
        </div>
    </>)
}
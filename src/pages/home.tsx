import { Card, CardContent } from "@/components/ui/card";
import TopBar from "@/components/TopBar";
import NavBar from "@/components/NavBar";
import { useState } from "react";

export default function HomePage() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar onHamburgerClick={() => setNavOpen((open) => !open)} />
      <NavBar show={navOpen} />
      {/* Heading at the top */}

      <br />
      <div className="w-full px-8 pt-8 flex flex-col items-start">
        <h1 className="text-5xl leading-tight tracking-tight font-bold">
          How To Code App
        </h1>
        <h2 className="text-2xl leading-tight tracking-tight">
          Instructions for setting up a new Code App
        </h2>
         <h2 className="text-2xl leading-tight tracking-tight">
          (This is very crude and still in progress)
        </h2>
        <br />
      </div>

     

      {/* Centered card for steps */}
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col justify-center w-3/4">
          <Card className="min-w-[350px]">
            <CardContent className="flex flex-col items-start">
              <div className="w-full text-lg font-semibold ">
                0. Prerequisites
              </div>
              <div className="">
                <p>You need: </p>
                <ul>
                  <li>React</li>
                  <li>Pac CLI</li>
                  <li>Git Gud</li>
                </ul>
              </div>
              <br></br>
              <div className="w-full text-lg font-semibold ">
                1. Get Template Folder
              </div>
              <p className="div">
                <p>
                  Clone the Microsoft Repo{" "}
                  <code className="bg-gray-100">
                    https://github.com/microsoft/PowerAppsCodeApps.git
                  </code>{" "}
                  to a new folder on your machine{" "}
                </p>{" "}
              </p>
              <p>
                Extract the folder from within the Repo named 'Starter'. This
                should exist in the 'Templates' directory, rename Starter to
                your project name
              </p>
              <br></br>
              <div className="w-full text-lg font-semibold mb-2 ">
                2. Open Directory
              </div>
              <div className="demo w-full">
                Open a cmd window within newly named project folder and run the
                following Commands:{" "}
              </div>
              <p className="div">
                <p>
                  Clone the Microsoft Repo{" "}
                  <code className="bg-gray-100">Pac Create Auth</code> to the
                  created folder - Select yourself{" "}
                </p>{" "}
              </p>
              <br></br>
              <div className="w-full text-lg font-semibold mb-2 ">
                3. Run the following
              </div>
    

              <p>                
                <code className="bg-gray-100">Pac Env List</code> 
              </p>
               <br></br>
              <p>                
                <code className="bg-gray-100">Pac Env Select --environment &lt;environmentID&gt;</code> 
              </p>
               <br></br>
              <p>                
                <code className="bg-gray-100">npm i --save-dev @types/node</code> 
              </p>
               <br></br>
               <p>                 
                  <code className="bg-gray-100">npm audit fix</code> if there are any errors returned{" "}
                </p>{" "}
              <br></br>


              <div className="w-full text-lg font-semibold mb-2 ">
                4. Create the app
              </div>
              <p>Another Command!</p>
            
              <p>    <code className="bg-gray-100">Pac Code Init --displayName &lt;YourAppsDisplayName&gt;</code> </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

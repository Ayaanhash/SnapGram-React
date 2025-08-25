import React from "react";
export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://download.logo.wine/logo/React_(web_framework)/React_(web_framework)-Logo.wine.png"
                            alt="image"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                            React development is carried out by passionate developers
                        </h2>
                        <p className="mt-6 text-gray-600">
                            React development is driven by passionate developers who enjoy building dynamic, user-friendly, and scalable web applications. With its component-based architecture and powerful ecosystem, React empowers developers to turn ideas into interactive experiences. The enthusiasm of the React community constantly fuels innovation, best practices, and new tools, making it one of the most exciting and fast-evolving areas of modern web development.

                        </p>
                        
                    </div>
                </div>
            </div>
        </div>
    );
}
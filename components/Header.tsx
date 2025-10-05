
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-md w-full p-4 flex items-center">
            <div className="flex items-center space-x-3">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.747-6.91h11.494c-1.285-3.35-4.62-5.747-8.548-5.747S4.537 7.037 3.253 10.387h8.747z"></path></svg>
                <h1 className="text-2xl font-bold text-gray-800">AI Facebook Fanpage Builder</h1>
            </div>
        </header>
    );
};

export default Header;

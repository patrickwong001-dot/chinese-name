import React, { useState } from 'react';

const NameGenerator: React.FC = () => {
    const [preferences, setPreferences] = useState({ gender: '', style: '' });
    const [generatedName, setGeneratedName] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPreferences({ ...preferences, [e.target.name]: e.target.value });
    };

    const generateName = () => {
        // Name generation logic based on preferences
        const names = {
            male: ['Wei', 'Li', 'Ming'],
            female: ['Xiu', 'Lan', 'Mei'],
        };

        const selectedNames = names[preferences.gender] || [];
        const randomName = selectedNames[Math.floor(Math.random() * selectedNames.length)];
        setGeneratedName(randomName);
    };

    return (
        <div>
            <h1>Chinese Name Generator</h1>
            <form>
                <label htmlFor="gender">Gender:</label>
                <select name="gender" onChange={handleInputChange}>
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                </select>

                <label htmlFor="style">Style:</label>
                <select name="style" onChange={handleInputChange}>
                    <option value="">Select</option>
                    <option value="traditional">Traditional</option>
                    <option value="modern">Modern</option>
                </select>

                <button type="button" onClick={generateName}>Generate Name</button>
            </form>
            {generatedName && <h2>Generated Name: {generatedName}</h2>}
        </div>
    );
};

export default NameGenerator;
import { useState } from 'react'

function AddItemForm() {
    const [category, setCategory] = useState('')
    const [color, setColor] = useState('')
    const [fit, setFit] = useState('')
    const [material, setMaterial] = useState('')
    const [occasion, setOccasion] = useState('')
    
    return (
        <div>

            <h2>Add Item</h2>
            
            <form>
                {/* category form */}
                <label htmlFor="category">Category</label>
                <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="hat">Hat</option>
                    <option value="top">Top</option>
                    <option value="bottom">Bottom</option>
                    <option value="jacket">Jacket</option>
                    <option value="shoe">Shoe</option>
                    <option value="accessory">Accessory</option>
                </select>
                       
                {/* color form */}
                <label htmlFor="color">Color</label>
                <select id="color" value={color} onChange={(e) => setColor(e.target.value)}>
                    <option value="">Select Color</option>
                    <option value="black">Black</option>
                    <option value="white">White</option>
                    <option value="gray">Gray</option>
                    <option value="navy">Navy</option>
                    <option value="blue">Blue</option>
                    <option value="brown">Brown</option>
                    <option value="beige">Beige</option>
                    <option value="olive">Olive</option>
                </select>
           
                {/* fit form */}          
                <label htmlFor="fit">Fit</label>
                <select id="fit" value={fit} onChange={(e) => setFit(e.target.value)}>
                    <option value="">Select Fit</option>
                    <option value="slim">Slim</option>
                    <option value="regular">Regular</option>
                    <option value="relaxed">Relaxed</option>
                    <option value="boxy">Boxy</option>
                </select>
          
                {/* material form */}
                <label htmlFor="material">Material</label>          
                <select id="material" value={material} onChange={(e) => setMaterial(e.target.value)}>
                    <option value="">Select Material</option>
                    <option value="cotton">Cotton</option>
                    <option value="nylon">Nylon</option>
                    <option value="wool">Wool</option>
                    <option value="polyester">Polyester</option>
                </select>
           
                {/* occasion form */}
                <label htmlFor="occasion">Occasion</label>
                <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                    <option value="">Select Occasion</option>
                    <option value="casual">Casual</option>
                    <option value="smart casual">Smart Casual</option>
                    <option value="formal">Formal</option>
                    <option value="athletic">Athletic</option>
                </select>
            </form>
        </div>
    )
}

export default AddItemForm
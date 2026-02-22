const { DataTypes } = require('sequelize');
const sequelize = require('./db'); 

// 1. Define the Parent Model (The table the Foreign Key points to)
const State = sequelize.define('state', {
    state_name: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: false });

// 2. Define your existing City Model
const City = sequelize.define('city_environment', {
    city_name: { type: DataTypes.STRING },
    max_temp:  { type: DataTypes.INTEGER },
    max_aqi:   { type: DataTypes.INTEGER }
}, { timestamps: false });

// 3. ESTABLISH THE RELATIONSHIP
// This adds 'stateId' as a Foreign Key in the City table automatically
State.hasMany(City, { foreignKey: 'state_id' });
City.belongsTo(State, { foreignKey: 'state_id' });

async function runDemo() {
    try {
        await sequelize.authenticate();
        console.log('Database connected');

        // Sync: Using alter: true adds the foreign key column to your existing table
        await sequelize.sync({ alter: true }); 

        // --- STEP A: Create a State (The Parent) ---
        const newState = await State.create({ state_name: 'Gujarat' });
        console.log('State Created:', newState.state_name);

        // --- STEP B: Create a City linked to that State ---
        const newCity = await City.create({ 
            city_name: 'Surat', 
            max_temp: 35, 
            max_aqi: 150,
            state_id: newState.id  // Linking via the Foreign Key
        });
        console.log('City Created and linked to State ID:', newCity.state_id);

        // --- STEP C: Find City AND its State (JOIN) ---
        const findCity = await City.findOne({ 
            where: { city_name: 'Surat' },
            include: State // This performs the SQL JOIN
        });
        
        if (findCity && findCity.state) {
            console.log(`Found: ${findCity.city_name} in ${findCity.state.state_name}`);
        }

        // --- STEP D: Update Logic ---
        // await City.update({ city_name: 'Bhavnagar' }, { where: { city_name: 'Surat' } });
        // console.log('Updated Surat to Bhavnagar');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
    }
}

runDemo();
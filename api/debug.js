const { MongoClient } = require('mongodb');

// Get the connection string from environment variable or query param
const MONGODB_URI = process.env.MONGODB_URI;

module.exports = async (req, res) => {
  if (!MONGODB_URI) {
    return res.status(500).json({ 
      error: 'Environment Variable Missing', 
      details: 'process.env.MONGODB_URI is undefined.' 
    });
  }

  // Mask the password for safety in response
  const maskedUri = MONGODB_URI.replace(/:([^:@]+)@/, ':****@');

  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 5000 // Timeout faster (5s) for testing
  });

  try {
    console.log('Attempting to connect to MongoDB...');
    await client.connect();
    
    // Ping the database
    await client.db("admin").command({ ping: 1 });
    
    res.status(200).json({
      status: 'Success',
      message: 'Connected successfully to MongoDB Atlas!',
      env_var_masked: maskedUri
    });
  } catch (error) {
    console.error('Connection failed:', error);
    res.status(500).json({
      status: 'Error',
      message: 'Failed to connect to MongoDB.',
      error_name: error.name,
      error_message: error.message,
      env_var_masked: maskedUri
    });
  } finally {
    await client.close();
  }
};





// CREATE TABLE customers (
//     id SERIAL PRIMARY KEY,
//     name VARCHAR(100) NOT NULL,
//     phone VARCHAR(15),
//     email VARCHAR(150),
//     address TEXT,
//     country VARCHAR(100),
//     city VARCHAR(100),
//     pincode VARCHAR(10),
//     pan_number VARCHAR(20),

//     role VARCHAR(50) DEFAULT 'user'
//         CHECK (role IN ('admin', 'user')),

//     status VARCHAR(20) DEFAULT 'pending'
//         CHECK (status IN ('pending', 'success'))
// );



// CREATE TABLE campaigns (
//     id SERIAL PRIMARY KEY,
//     title VARCHAR(200) NOT NULL,
//     description TEXT,
//     target_amount NUMERIC(12,2),
//     collected_amount NUMERIC(12,2) DEFAULT 0,
//     status VARCHAR(20) DEFAULT 'active'
//         CHECK (status IN ('active', 'completed'))
// );




// CREATE TABLE donations (
//     id SERIAL PRIMARY KEY,
//     customer_id INT REFERENCES customers(id),

//     title VARCHAR(200),

//     amount NUMERIC(12,2) NOT NULL,
//     payment_method VARCHAR(50),
//     transaction_id VARCHAR(100),
    
//     status VARCHAR(20) DEFAULT 'pending'
//         CHECK (status IN ('pending', 'success', 'failed')),

//     donated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
// );
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const USER_INFO = {
    full_name: "ankush_mitra", 
    birth_date: "08022004", 
    email: "ankush.mitra4u@gmail.com", 
    roll_number: "22BCE8000" 
};

function isAlphabet(char) {
    return /[a-zA-Z]/.test(char);
}

function isNumeric(char) {
    return /[0-9]/.test(char);
}

function isSpecialChar(char) {
    return !isAlphabet(char) && !isNumeric(char);
}
function processAlphabetsForConcat(alphabets) {
    let allChars = [];
    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlphabet(char)) {
                allChars.push(char.toLowerCase());
            }
        }
    });
    allChars.reverse();
    let result = '';
    for (let i = 0; i < allChars.length; i++) {
        if (i % 2 === 0) {
            result += allChars[i].toUpperCase();
        } else {
            result += allChars[i].toLowerCase();
        }
    }
    
    return result;
}


app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input. 'data' must be an array."
            });
        }
        

        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        
        data.forEach(item => {
            const str = String(item);
            
            if (isNumeric(str)) {
                const num = parseInt(str, 10);
                sum += num;
                
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
            }
            else if (/^[a-zA-Z]+$/.test(str)) {
                alphabets.push(str.toUpperCase());
            }
            else {
                for (let char of str) {
                    if (isNumeric(char)) {
                        const num = parseInt(char, 10);
                        sum += num;
                        
                        if (num % 2 === 0) {
                            evenNumbers.push(char);
                        } else {
                            oddNumbers.push(char);
                        }
                    } else if (isAlphabet(char)) {
                        alphabets.push(char.toUpperCase());
                    } else if (isSpecialChar(char)) {
                        specialCharacters.push(char);
                    }
                }
            }
        });
        
        const concatString = processAlphabetsForConcat(alphabets);
        
        const userId = `${USER_INFO.full_name}_${USER_INFO.birth_date}`;
        const response = {
            is_success: true,
            user_id: userId,
            email: USER_INFO.email,
            roll_number: USER_INFO.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(sum), 
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
});

app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});


app.get('/health', (req, res) => {
    res.status(200).json({
        status: "API is running",
        timestamp: new Date().toISOString()
    });
});

app.get('/', (req, res) => {
    res.json({
        message: "BFHL API is running",
        endpoints: {
            post_bfhl: "/bfhl",
            get_bfhl: "/bfhl",
            health: "/health"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
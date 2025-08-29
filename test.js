
const http = require('http');


const testCases = [
    {
        name: "Example A",
        data: ["a","1","334","4","R", "$"]
    },
    {
        name: "Example B", 
        data: ["2","a", "y", "4", "&", "-", "*", "5","92","b"]
    },
    {
        name: "Example C",
        data: ["A","ABcD","DOE"]
    }
];

function makeRequest(data, testName) {
    const postData = JSON.stringify({ data });
    
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/bfhl',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = http.request(options, (res) => {
        let responseData = '';
        
        res.on('data', (chunk) => {
            responseData += chunk;
        });
        
        res.on('end', () => {
            console.log(`\n--- ${testName} ---`);
            console.log('Request:', postData);
            console.log('Response:', responseData);
            console.log('Status Code:', res.statusCode);
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with request: ${e.message}`);
    });

    req.write(postData);
    req.end();
}

setTimeout(() => {
    console.log('Running API tests...');
    
    testCases.forEach((testCase, index) => {
        setTimeout(() => {
            makeRequest(testCase.data, testCase.name);
        }, index * 1000); 
    });
}, 2000);

console.log('Starting tests in 2 seconds...');
console.log('Make sure your server is running on port 3000');
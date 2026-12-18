module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/firestore",
                "pathname": "/docs/firestore/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "firestore",
                "content-type": "text/html",
                "public": "true"
            }
        }
    ]
};
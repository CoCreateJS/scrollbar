module.exports = {
    "organizationId": "",
    "key": "",
    "host": "",
    "sources": [
        {
            "array": "files",
            "object": {
                "name": "index.html",
                "path": "/docs/overlay-scroll",
                "pathname": "/docs/overlay-scroll/index.html",
                "src": "{{./docs/index.html}}",
                "host": [
                    "*"
                ],
                "directory": "overlay-scroll",
                "content-type": "{{content-type}}",
                "public": "true"
            }
        }
    ]
};
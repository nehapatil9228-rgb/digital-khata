function checkSystem() {
    const tools = [
        { name: "Node.js", status: "Ready" },
        { name: "NPM", status: "Ready" },
        { name: "MySql", status: "Installing..." },
        { name: "MongoDB", status: "Installing..." },
    ];

    tools.forEach((tool) => {
        console.log(`${tool.name}: ${tool.status}`);
    });
}

checkSystem();

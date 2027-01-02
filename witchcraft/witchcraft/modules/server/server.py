import os
from witchcraft.metalcore.core import *

def llama_api_server(host: str, port: int, model: str, backend: str) -> int:
    default_model = f"{NT_DATAROOT}models/model.gguf"
    backends = ["llama", "prism"]
    if model == "":
        model = default_model

    if backend not in backends:
        net_logger(f"Harpia server failed to start :: Invalid backend {backend}, must be one of {backends}", color="red", style="bold", newline=True)
        return 1

    if backend == "prism": 
        backend = "llama-prism"

    command = f"{NT_DATAROOT}pkg/{backend}/llama-server --host {host} --port {port} -m {model} --jinja --ctx-size 3000 --batch-size 8 --repeat-last-n 64 --repeat-penalty 1.1"
    net_logger("Harpia (llama server) is loading the model and may take a while, update the web ui!", color="green", style="bold", newline=True)

    buffer = net_exec(command)

    if buffer is None:
        net_logger("Harpia server failed to start", color="yellow", style="bold", newline=True)
        net_logger(str(buffer), color="white", style="normal", newline=True)
    if buffer.get("status", 0) != 0:
        net_logger(f"Harpia server failed to start (exit code {buffer.get('status')})", color="yellow", style="bold", newline=True)
        if buffer.get("stderr"):
            net_logger(buffer["stderr"], color="red", style="bold", newline=True)
        if buffer.get("stdout"):
            net_logger(buffer["stdout"], color="white", style="normal", newline=True)
        return buffer.get("status", 1)

    return 0

def server(host: str, port: str, folder: str, ztoken: str, full: str, model: str, backend: str) -> int:

    spider = SPIDER

    try:
        if full == "yes":
            if not model:
                net_logger(f"[ERROR] :: Not model given, model is: {model}", "red", "bold")
                exit(1)            
            os.system(f"./main.py server.harpia --host {host} --port 5599 --model {model} --backend {backend} &")

        eyeliner("WitchcraftFEX webui server is running!")
        net_logger(spider, "magenta", "bold", False)
        net_logger(f"Running web server :: http://{host}:{port}", "green", "bold", True)
        net_logger(f"Running MCP server :: http://{host}:{port}/api/mcp", "green", "bold", True)
        net_logger("Press Ctrl+C to stop the server", "white", "normal", True)
        
        command = f"python3 {NT_DATAROOT}pkg/server/server.py {host} {port} {folder} {ztoken}"
        buffer = net_exec(command)
        if buffer.get("stderr"):
            net_logger(buffer["stderr"], "red", "bold", True)
        if buffer.get("stdout"):
            net_logger(buffer["stdout"], "white", "normal", True)
        
        return buffer.get("status", 0)
        
    except KeyboardInterrupt:
        print("\n")
        net_logger("Ctrl+C received. Shutting down server...", "yellow", "bold", True)
        
        # Cleanup: kill any background processes
        if full == "yes":
            net_logger("Stopping Harpia server...", "white", "normal", True)
            os.system("pkill -f 'main.py server.harpia'")
        
        return 0

def server_llama_wrapper(args_v):
    host = search_arg(args_v, "host")
    port = search_arg(args_v, "port")
    model = search_arg(args_v, "model")
    backend = search_arg(args_v, "backend")
    return  llama_api_server(host, port, model, backend) 

def server_default_wrapper(args_v):
    ztoken = NT_COSMIC_SIGKEY
    model = f"{NT_DATAROOT}models/model.gguf"
    return server("localhost", "5500", f"{NT_DATAROOT}webui", ztoken, "yes", model, "llama")


def server_default_prism_wrapper(args_v):
    ztoken = NT_COSMIC_SIGKEY
    model = f"{NT_DATAROOT}models/model.gguf"
    return server("localhost", "5500", f"{NT_DATAROOT}webui", ztoken, "yes", model, "prism")

def server_minimal_wrapper(args_v):
    ztoken = NT_COSMIC_SIGKEY
    return server("localhost", "5500", f"{NT_DATAROOT}webui", ztoken, "no", None, "")

def server_wrapper(args_v):
    host = search_arg(args_v, "host")
    port = search_arg(args_v, "port")
    folder = search_arg(args_v, "folder")
    full = search_arg(args_v, "full", False)
    model = search_arg(args_v, "model")
    backend = search_arg(args_v, "backend")
    ztoken = NT_COSMIC_SIGKEY
    return server(host, port, folder, ztoken, full, model, backend)

def net_setup_default_model(args_v):
    model = search_arg(args_v, "model")
    net_logger("HINT: Use the absolute path; relative paths will break when loading the model.", "yellow", "bold")
    net_exec(f"rm {NT_DATAROOT}models/model.gguf")
    net_exec(f"ln -s {model} {NT_DATAROOT}models/model.gguf > /dev/null")
    net_logger("Link a default model has been set", "green", "bold")
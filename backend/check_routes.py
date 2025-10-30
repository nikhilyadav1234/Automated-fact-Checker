from importlib import import_module

mod = import_module("server")
app = getattr(mod, "app")

print("Registered routes:")
for route in app.routes:
    print(route.path)

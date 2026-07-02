"""TradingSniper Evolution – entry point.

Starts the TradingEngine on a background thread and launches the GUI.
"""

import queue
import threading

from engine import TradingEngine
from gui import TradingGUI


def main():
    message_queue = queue.Queue()

    engine = TradingEngine(message_queue)
    engine_thread = threading.Thread(target=engine.run, daemon=True)
    engine_thread.start()

    app = TradingGUI(message_queue)
    app.protocol("WM_DELETE_WINDOW", lambda: _on_close(app, engine))
    app.mainloop()


def _on_close(app, engine):
    engine.stop()
    app.destroy()


if __name__ == "__main__":
    main()

"use client";

import { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

export default function InteractiveTerminal() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const term = useRef<Terminal | null>(null);
  const fitAddon = useRef<FitAddon | null>(null);
  const cwdRef = useRef<string>("");
  const isInitialized = useRef(false);

  useEffect(() => {
    if (!terminalRef.current || isInitialized.current) return;
    isInitialized.current = true;

    term.current = new Terminal({
      theme: {
        background: "#1e1e1e",
        foreground: "#e3e3e3",
        cursor: "#f59e0b", // amber-500
      },
      fontFamily: "monospace",
      fontSize: 12,
      cursorBlink: true,
    });
    
    fitAddon.current = new FitAddon();
    term.current.loadAddon(fitAddon.current);
    term.current.open(terminalRef.current);
    
    // Slight delay to ensure parent dimensions are computed before fitting
    setTimeout(() => {
      fitAddon.current?.fit();
    }, 100);

    let inputBuffer = "";
    
    // Function to render the prompt with the current CWD
    const prompt = () => {
      const displayCwd = cwdRef.current || "~";
      term.current?.write(`\r\n\x1b[1;36m${displayCwd}\x1b[0m \x1b[1;32m$\x1b[0m `);
    };

    term.current.write("Welcome to the interactive terminal.\r\nType 'help' for basic info.\r\n");
    prompt();

    term.current.onData(async (data) => {
      // Handle enter key
      if (data === "\r") {
        term.current?.write("\r\n");
        const command = inputBuffer.trim();
        inputBuffer = "";

        if (command) {
          try {
            const res = await fetch("/api/terminal/execute", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ command, cwd: cwdRef.current || undefined }),
            });
            const result = await res.json();

            if (result.cwd) {
              cwdRef.current = result.cwd;
            }

            if (result.stdout) {
              const formattedOutput = result.stdout.replace(/\n/g, "\r\n");
              // Check if output doesn't end with a newline
              term.current?.write(formattedOutput + (formattedOutput.endsWith("\r\n") ? "" : "\r\n"));
            }
            if (result.stderr) {
              const formattedError = result.stderr.replace(/\n/g, "\r\n");
              term.current?.write(`\x1b[31m${formattedError}\x1b[0m` + (formattedError.endsWith("\r\n") ? "" : "\r\n"));
            }
          } catch (err: any) {
            term.current?.write(`\x1b[31mError executing command: ${err.message}\x1b[0m\r\n`);
          }
        }
        prompt();
      } else if (data === "\x7f") {
        // Handle backspace
        if (inputBuffer.length > 0) {
          inputBuffer = inputBuffer.slice(0, -1);
          term.current?.write("\b \b");
        }
      } else if (data === "\x03") {
        // Ctrl+C
        inputBuffer = "";
        prompt();
      } else {
        // Print character
        inputBuffer += data;
        term.current?.write(data);
      }
    });

    const handleResize = () => {
      fitAddon.current?.fit();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      term.current?.dispose();
    };
  }, []);

  return <div ref={terminalRef} className="w-full h-full p-2 overflow-hidden bg-[#1e1e1e]" />;
}

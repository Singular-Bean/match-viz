/*
 * Copyright (c) 2022. Glowbuzzer. All rights reserved
 */

import { defineConfig } from "vite"

/**
 * @type {import('vite').UserConfig}
 */
export default defineConfig(({ mode }) => ({
    base: mode === "production" ? "/match-viz/" : "/"
}))

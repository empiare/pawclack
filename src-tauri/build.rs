fn main() {
    // tauri-codegen embeds `frontendDist` at compile time; make cargo notice
    // frontend changes without touching Rust sources.
    println!("cargo:rerun-if-changed=../frontend");
    tauri_build::build()
}

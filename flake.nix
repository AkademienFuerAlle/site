{
  description = "Build environment for Akademien für Alle e.V.";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs = { nixpkgs, ... }: {
    devShells = nixpkgs.lib.genAttrs [
      "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin"
    ] (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        manifest = builtins.fromJSON (builtins.readFile ./package.json);
        pnpm = pkgs.pnpm_11.override {
          version = "11.24.0";
          hash = "sha256-0eqyQzFyZhzDahjshfzpP3cdsZYnFzKcwB7JwoJMok8=";
          nodejs-slim = pkgs.nodejs_24;
        };
      in {
        default = assert manifest.packageManager == "pnpm@${pnpm.version}";
          pkgs.mkShellNoCC {
            packages = [ pkgs.nodejs_24 pnpm pkgs.just pkgs.openssh pkgs.rsync ];
            ASTRO_TELEMETRY_DISABLED = "1";
          };
      });
  };
}

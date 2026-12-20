export async function myFunction() {
  await Bun.write(Bun.stdout, 'Hello, World!\n');
}

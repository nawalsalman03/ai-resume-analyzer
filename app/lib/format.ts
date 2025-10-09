/**
 * Formats a number of bytes into a human-readable string
 * @param bytes - The size in bytes
 * @param decimals - Number of decimal places to show (default: 2)
 * @returns Formatted size string with appropriate unit (B, KB, MB, GB, etc.)
 */
export function formatSize(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  // Ensure we don't go beyond our defined sizes
  const unit = sizes[Math.min(i, sizes.length - 1)];
  const value = parseFloat((bytes / Math.pow(k, i)).toFixed(decimals));
  
  return `${value} ${unit}`;
}

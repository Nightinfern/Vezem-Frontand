module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.jsx', '.json', '.tsx', '.ts'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@router': './src/router',
          '@utils': './src/utils',
          '@assets': './src/assets',
          '@apps': './src/apps',
        },
      },
    ],
  ],
};

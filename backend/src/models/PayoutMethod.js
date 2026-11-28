const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const PayoutMethod = sequelize.define('PayoutMethod', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('bank', 'paypal', 'razorpay'),
      allowNull: false
    },
    provider: {
      type: DataTypes.STRING
    },
    accountName: {
      type: DataTypes.STRING
    },
    accountNumber: {
      type: DataTypes.STRING
    },
    isDefault: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    timestamps: true,
    underscored: true
  });

  return PayoutMethod;
};
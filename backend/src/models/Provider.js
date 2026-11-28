const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Provider = sequelize.define('Provider', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true
    },
    businessName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    category: {
      type: DataTypes.STRING
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 0
    },
    totalReviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    location: {
      type: DataTypes.JSON
    },
    serviceAreas: {
      type: DataTypes.ARRAY(DataTypes.STRING)
    }
  }, {
    timestamps: true,
    underscored: true
  });

  Provider.associate = (models) => {
    Provider.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return Provider;
};
const { Sequelize, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const JobRequest = sequelize.define('JobRequest', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    budget: {
      type: DataTypes.DECIMAL(10, 2)
    },
    status: {
      type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'completed', 'cancelled'),
      defaultValue: 'pending'
    },
    jobType: {
      type: DataTypes.ENUM('fixed', 'hourly', 'project'),
      defaultValue: 'fixed'
    },
    requiredSkills: {
      type: DataTypes.ARRAY(DataTypes.STRING)
    },
    postedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    timestamps: true,
    underscored: true
  });

  JobRequest.associate = (models) => {
    JobRequest.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return JobRequest;
};
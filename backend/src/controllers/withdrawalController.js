const Withdrawal = require('../models/Withdrawal');
const PayoutMethod = require('../models/PayoutMethod');

exports.getAvailableBalance = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const totalEarnings = await Withdrawal.sum('amount', {
      where: {
        userId,
        status: 'completed'
      }
    });
    
    const pendingWithdrawals = await Withdrawal.sum('amount', {
      where: {
        userId,
        status: 'pending'
      }
    });
    
    res.json({
      success: true,
      data: {
        totalEarnings: totalEarnings || 0,
        pendingWithdrawals: pendingWithdrawals || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getFinancialSummary = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const withdrawals = await Withdrawal.findAll({
      where: { userId },
      order: [['requestedAt', 'DESC']],
      limit: 10
    });
    
    res.json({
      success: true,
      data: withdrawals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.createWithdrawalRequest = async (req, res) => {
  try {
    const { amount, payoutMethodId } = req.body;
    const userId = req.user.id;
    
    const payoutMethod = await PayoutMethod.findByPk(payoutMethodId);
    
    if (!payoutMethod || payoutMethod.userId !== userId) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payout method'
      });
    }
    
    const withdrawal = await Withdrawal.create({
      userId,
      amount,
      payoutMethodId,
      status: 'pending'
    });
    
    res.status(201).json({
      success: true,
      data: withdrawal,
      message: 'Withdrawal request created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};